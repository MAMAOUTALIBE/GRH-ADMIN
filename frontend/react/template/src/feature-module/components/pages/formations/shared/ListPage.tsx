import { useCallback, useEffect, useMemo, useState } from "react";
import type { ColumnType } from "antd/es/table";
import { Link } from "react-router-dom";
import Datatable from "../../../../../core/common/dataTable";
import SearchInput from "../../../../../core/common/dataTable/dataTableSearch";
import { useDebounce } from "../../../../../core/hooks/useDebounce";
import { showToast } from "../../../../../core/common/toast";

type FetcherResult<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

type ListPageProps<T extends { id: number }> = {
  title: string;
  description?: string;
  columns: ColumnType<T>[];
  fetcher: (params: Record<string, unknown>) => Promise<FetcherResult<T>>;
  deleteFn: (id: number) => Promise<void>;
  editRoute: (record: T, mode?: "view" | "edit") => string;
  createRoute: string;
  recordLabel?: (record: T) => string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  extraParams?: Record<string, unknown>;
  refreshKey?: unknown;
};

const ListPage = <T extends { id: number }>({
  title,
  description,
  columns,
  fetcher,
  deleteFn,
  editRoute,
  createRoute,
  recordLabel,
  searchPlaceholder,
  emptyMessage,
  extraParams,
  refreshKey,
}: ListPageProps<T>) => {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [pagination, setPagination] = useState({ count: 0, next: null as string | null, previous: null as string | null });

  const debouncedSearch = useDebounce(searchText, 450);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = await fetcher({ page, search: debouncedSearch, ...extraParams });
      setRows(payload.results);
      setPagination({ count: payload.count, next: payload.next, previous: payload.previous });
    } catch (err) {
      const payload = err as Error;
      setError(payload.message || "Impossible de récupérer les données.");
    } finally {
      setLoading(false);
    }
  }, [fetcher, page, debouncedSearch, extraParams]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const handleDelete = useCallback(
    async (record: T) => {
      const label = recordLabel ? recordLabel(record) : `#${record.id}`;
      if (!window.confirm(`Confirmer la suppression de ${label} ?`)) {
        return;
      }
      try {
        await deleteFn(record.id);
        showToast(`${label} supprimé(e)`, "success");
        load();
      } catch (err) {
        showToast("La suppression a échoué", "danger");
      }
    },
    [deleteFn, load, recordLabel]
  );

  const dataColumns = useMemo(() => {
    const actionColumn: ColumnType<T> = {
      title: "Actions",
      dataIndex: "id",
      render: (_: unknown, record: T) => (
        <div className="d-flex gap-2">
          <Link
            to={editRoute(record, "view")}
            className="btn btn-sm btn-outline-secondary"
            title="Voir"
          >
            <i className="ti ti-eye" />
          </Link>
          <Link
            to={editRoute(record, "edit")}
            className="btn btn-sm btn-outline-info"
            title="Modifier"
          >
            <i className="ti ti-pencil" />
          </Link>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            title="Supprimer"
            onClick={() => handleDelete(record)}
          >
            <i className="ti ti-trash" />
          </button>
        </div>
      ),
    };
    return [...columns, actionColumn];
  }, [columns, editRoute, handleDelete]);

  const canGoNext = Boolean(pagination.next);
  const canGoPrev = Boolean(pagination.previous);

  return (
    <div className="page-wrapper">
      <div className="content">
        <div className="page-header d-flex flex-column gap-2">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4 className="page-title mb-0">{title}</h4>
              {description && <p className="text-muted mb-0">{description}</p>}
            </div>
            <Link to={createRoute} className="btn btn-primary d-flex align-items-center gap-2">
              <i className="ti ti-plus" />
              Ajouter
            </Link>
          </div>
          <div className="d-flex flex-wrap align-items-center gap-2">
            <SearchInput value={searchText} placeholder={searchPlaceholder} onChange={setSearchText} />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Chargement...</span>
            </div>
          </div>
        ) : error ? (
          <div className="alert alert-danger d-flex justify-content-between align-items-center">
            <div>{error}</div>
            <button className="btn btn-outline-light" type="button" onClick={load}>
              Réessayer
            </button>
          </div>
        ) : rows.length === 0 ? (
          <div className="border rounded py-5 text-center">
            <p className="mb-2">{emptyMessage || "Aucune donnée"}</p>
            <Link to={createRoute} className="btn btn-outline-primary">
              Créer un élément
            </Link>
          </div>
        ) : (
          <div className="card">
            <div className="card-body p-0">
              <Datatable columns={dataColumns} dataSource={rows} searchText="" />
            </div>
          </div>
        )}

        <div className="d-flex justify-content-end align-items-center gap-2 mt-3">
          <span className="text-muted">
            Page {page} · {pagination.count ? `${pagination.count} résultats` : "0 résultat"}
          </span>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={!canGoPrev}
          >
            Précédent
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={() => setPage((prev) => prev + 1)}
            disabled={!canGoNext}
          >
            Suivant
          </button>
        </div>
      </div>
    </div>
  );
};

export default ListPage;
