import { Link } from "react-router-dom";
import type { FormEvent } from "react";

type FormLayoutProps = {
  title: string;
  description?: string;
  submitLabel: string;
  backRoute: string;
  loading?: boolean;
  error?: string | null;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
  children: React.ReactNode;
};

const FormLayout = ({
  title,
  description,
  submitLabel,
  backRoute,
  loading,
  error,
  onSubmit,
  children,
}: FormLayoutProps) => (
  <div className="page-wrapper">
    <div className="content">
      <div className="page-header d-flex flex-column gap-2">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h4 className="page-title mb-0">{title}</h4>
            {description && <p className="text-muted mb-0">{description}</p>}
          </div>
          <Link to={backRoute} className="btn btn-outline-secondary">
            Retour
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

        <div className="card">
          <div className="card-body">
            <form id="entity-form" onSubmit={onSubmit}>
              {children}
              <div className="d-flex justify-content-end gap-2 mt-4">
                <Link to={backRoute} className="btn btn-light">
                  Annuler
                </Link>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading && <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>}
                  {submitLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
    </div>
  </div>
);

export default FormLayout;
