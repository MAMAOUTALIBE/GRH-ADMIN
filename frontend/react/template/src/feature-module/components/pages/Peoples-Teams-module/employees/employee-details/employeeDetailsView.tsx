import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useSearchParams } from "react-router-dom";
import dayjs from "dayjs";
import Footer from "../../../../../../core/common/footer/footer";
import ImageWithBasePath from "../../../../../../core/imageWithBasePath";
import { all_routes } from "../../../../../routes/all_routes";
import { getEmployee } from "../../../../../../core/services/employees.service";

type TabKey =
    | "employment"
    | "detail"
    | "document"
                                                                                                </div >
                                                                                        </div >
                                                                                </div >
                                                                        </div >
                                                                </div >
                                                        )}

{
    activeTab === "document" && (
        <div className="card shadow card-sm mb-0">
            <div className="card-body">
                <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                        <h6 className="fw-semibold fs-16 mb-1">Documents</h6>
                        <p className="fs-12 fw-medium text-gray mb-0">
                            Documents personnels et d'emploi
                        </p>
                    </div>
                </div>
                <div className="table-responsive">
                    <table className="table table-nowrap align-middle mb-0">
                        <thead>
                            <tr>
                                <th>Nom</th>
                                <th>Type</th>
                                <th>Ajouté le</th>
                            </tr>
                        </thead>
                        <tbody>
                            {documents.length ? (
                                documents.map((doc: any) => (
                                    <tr key={doc.id}>
                                        <td>{doc.title}</td>
                                        <td>{doc.document_type}</td>
                                        <td>
                                            {doc.added_at
                                                ? dayjs(doc.added_at).format("DD MMM YYYY")
                                                : "—"}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="text-center text-muted">
                                        Aucun document disponible.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

{
    activeTab === "payroll" && (
        <div className="card shadow card-sm mb-0">
            <div className="card-body">
                <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                        <h6 className="fw-semibold fs-16 mb-1">Paie</h6>
                        <p className="fs-12 fw-medium text-gray mb-0">
                            Informations de paie
                        </p>
                    </div>
                </div>
                <div className="table-responsive">
                    <table className="table table-nowrap align-middle mb-0">
                        <thead>
                            <tr>
                                <th>Devise</th>
                                <th>Montant</th>
                                <th>Fréquence</th>
                                <th>Date de début</th>
                                <th className="text-end">Actif</th>
                            </tr>
                        </thead>
                        <tbody>
                            {payrolls.length ? (
                                payrolls.map((pay: any) => (
                                    <tr key={pay.id}>
                                        <td>{pay.currency || employee.salary_currency || "—"}</td>
                                        <td>{pay.salary || employee.salary_amount || "—"}</td>
                                        <td>{pay.frequency || employee.salary_frequency || "—"}</td>
                                        <td>
                                            {pay.start_date
                                                ? dayjs(pay.start_date).format("DD MMM YYYY")
                                                : "—"}
                                        </td>
                                        <td className="text-end">
                                            <span
                                                className={`badge ${pay.is_active ? "badge-soft-success" : "badge-soft-danger"
                                                    }`}
                                            >
                                                {pay.is_active ? "Oui" : "Non"}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="text-center text-muted">
                                        Aucune information de paie disponible.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

{
    activeTab === "timeoff" && (
        <div className="card shadow card-sm mb-0">
            <div className="card-body">
                <h6 className="fw-semibold fs-16 mb-1">Congés</h6>
                <p className="fs-12 fw-medium text-gray mb-2">
                    Connexion à l'API des congés à prévoir.
                </p>
                <p className="mb-0 text-muted">
                    Aucune donnée de congés n'est encore reliée.
                </p>
            </div>
        </div>
    )
                        </div >
                      </div >
                    </div >
                  </div >
                </div >
              )
}

{
    activeTab === "document" && (
        <div className="card shadow card-sm mb-0">
            <div className="card-body">
                <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                        <h6 className="fw-semibold fs-16 mb-1">Documents</h6>
                        <p className="fs-12 fw-medium text-gray mb-0">
                            Documents personnels et d'emploi
                        </p>
                    </div>
                </div>
                <div className="table-responsive">
                    <table className="table table-nowrap align-middle mb-0">
                        <thead>
                            <tr>
                                <th>Nom</th>
                                <th>Type</th>
                                <th>Ajouté le</th>
                            </tr>
                        </thead>
                        <tbody>
                            {documents.length ? (
                                documents.map((doc: any) => (
                                    <tr key={doc.id}>
                                        <td>{doc.title}</td>
                                        <td>{doc.document_type}</td>
                                        <td>
                                            {doc.added_at
                                                ? dayjs(doc.added_at).format("DD MMM YYYY")
                                                : "—"}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="text-center text-muted">
                                        Aucun document disponible.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
<h6 className="fw-semibold fs-14">
    {employee.country_of_employment || "—"}
</h6>
                            </div >
    +                        </div >
        +                      </div >
            +                    </div >
                +                  </div >
                    +                </div >
                        +              )
}
+
    +              { activeTab === "document" && (
        +                <div className="card shadow card-sm mb-0">
            +                  <div className="card-body">
                +                    <div className="d-flex align-items-center justify-content-between mb-3">
                    +                      <div>
                        +                        <h6 className="fw-semibold fs-16 mb-1">Documents</h6>
                        +                        <p className="fs-12 fw-medium text-gray mb-0">
                            +                          Documents personnels et d'emploi
                            +                        </p>
                        +                      </div>
                    +                    </div>
                +                    <div className="table-responsive">
                    +                      <table className="table table-nowrap align-middle mb-0">
                        +                        <thead>
                            +                          <tr>
                                +                            <th>Nom</th>
                                +                            <th>Type</th>
                                +                            <th>Ajouté le</th>
                                +                          </tr>
                            +                        </thead>
                        +                        <tbody>
                            +                          {documents.length ? (
                                +                            documents.map((doc: any) => (
                                    +                              <tr key={doc.id}>
                                        +                                <td>{doc.title}</td>
                                        +                                <td>{doc.document_type}</td>
                                        +                                <td>
                                            +                                  {doc.added_at
                                                +                                    ? dayjs(doc.added_at).format("DD MMM YYYY")
                                            +                                    : "—"}
                                            +                                </td>
                                        +                              </tr>
                                    +                            ))
                                +                          ) : (
                                +                            <tr>
                                    +                              <td colSpan={3} className="text-center text-muted">
                                        +                                Aucun document disponible.
                                        +                              </td>
                                    +                            </tr>
                                +                          )}
                            +                        </tbody>
                        +                      </table>
                    +                    </div>
                +                  </div>
            +                </div>
        +              )}
+
    +              { activeTab === "payroll" && (
        +                <div className="card shadow card-sm mb-0">
            +                  <div className="card-body">
                +                    <div className="d-flex align-items-center justify-content-between mb-3">
                    +                      <div>
                        +                        <h6 className="fw-semibold fs-16 mb-1">Paie</h6>
                        +                        <p className="fs-12 fw-medium text-gray mb-0">
                            +                          Informations de paie
                            +                        </p>
                        +                      </div>
                    +                    </div>
                +                    <div className="table-responsive">
                    +                      <table className="table table-nowrap align-middle mb-0">
                        +                        <thead>
                            +                          <tr>
                                +                            <th>Devise</th>
                                +                            <th>Montant</th>
                                +                            <th>Fréquence</th>
                                +                            <th>Date de début</th>
                                +                            <th className="text-end">Actif</th>
                                +                          </tr>
                            +                        </thead>
                        +                        <tbody>
                            +                          {payrolls.length ? (
                                +                            payrolls.map((pay: any) => (
                                    +                              <tr key={pay.id}>
                                        +                                <td>{pay.currency || employee.salary_currency || "—"}</td>
                                        +                                <td>{pay.salary || employee.salary_amount || "—"}</td>
                                        +                                <td>{pay.frequency || employee.salary_frequency || "—"}</td>
                                        +                                <td>
                                            +                                  {pay.start_date
                                                +                                    ? dayjs(pay.start_date).format("DD MMM YYYY")
                                            +                                    : "—"}
                                            +                                </td>
                                        +                                <td className="text-end">
                                            +                                  <span
+                                    className={`badge ${+                                      pay.is_active ? "badge-soft-success" : "badge-soft-danger"
                                                +                                    }`}
+                                  >
                                            +                                    {pay.is_active ? "Oui" : "Non"}
                                            +                                  </span>
                                        +                                </td>
                                    +                              </tr>
                        +                            ))
                        +                          ) : (
                        +                            <tr>
                            +                              <td colSpan={5} className="text-center text-muted">
                                +                                Aucune information de paie disponible.
                                +                              </td>
                            +                            </tr>
+                          )}
                        +                        </tbody>
                    +                      </table>
                +                    </div>
            +                  </div>
        +                </div >
            +              )}
+
    +              { activeTab === "timeoff" && (
        +                <div className="card shadow card-sm mb-0">
            +                  <div className="card-body">
                +                    <h6 className="fw-semibold fs-16 mb-1">Congés</h6>
                +                    <p className="fs-12 fw-medium text-gray mb-2">
                    +                      Connexion à l'API des congés à prévoir.
                    +                    </p>
                +                    <p className="mb-0 text-muted">
                    +                      Aucune donnée de congés n'est encore reliée.
                    +                    </p>
                +                  </div>
            +                </div>
        +              )}
+
    +              { activeTab === "reviews" && (
        +                <div className="card shadow card-sm mb-0">
            +                  <div className="card-body">
                +                    <h6 className="fw-semibold fs-16 mb-1">Évaluations</h6>
                +                    <p className="fs-12 fw-medium text-gray mb-3">
                    +                      Feedbacks et scores
                    +                    </p>
                +                    <div className="table-responsive">
                    +                      <table className="table table-nowrap align-middle mb-0">
                        +                        <thead>
                            +                          <tr>
                                +                            <th>Date</th>
                                +                            <th>Score</th>
                                +                            <th>Commentaires</th>
                                +                          </tr>
                            +                        </thead>
                        +                        <tbody>
                            +                          {reviews.length ? (
                                +                            reviews.map((rev: any) => (
                                    +                              <tr key={rev.id}>
                                        +                                <td>
                                            +                                  {rev.review_date
                                                +                                    ? dayjs(rev.review_date).format("DD MMM YYYY")
                                            +                                    : "—"}
                                            +                                </td>
                                        +                                <td>{rev.score || "—"}</td>
                                        +                                <td>{rev.comments || "—"}</td>
                                        +                              </tr>
                                    +                            ))
                                +                          ) : (
                                +                            <tr>
                                    +                              <td colSpan={3} className="text-center text-muted">
                                        +                                Aucune évaluation disponible.
                                        +                              </td>
                                    +                            </tr>
                                +                          )}
                            +                        </tbody>
                        +                      </table>
                    +                    </div>
                +                  </div>
            +                </div>
        +              )}
+
    +              { activeTab === "settings" && (
        +                <div className="card shadow card-sm mb-0">
            +                  <div className="card-body">
                +                    <h6 className="fw-semibold fs-16 mb-2">Paramètres</h6>
                +                    <div className="d-flex align-items-center mb-2">
                    +                      <span className="badge badge-soft-primary me-2">Statut</span>
                    +                      <p className="mb-0 fs-13">{employee.statut || "—"}</p>
                    +                    </div>
                +                    <div className="d-flex align-items-center mb-2">
                    +                      <span className="badge badge-soft-success me-2">Visibilité</span>
                    +                      <p className="mb-0 fs-13">
                        +                        {employee.is_visible
                            +                          ? "Visible dans l'annuaire"
                        +                          : "Masqué"}
                        +                      </p>
                    +                    </div>
                +                    <p className="mb-0 fs-13 text-gray">
                    +                      Créé le :
                    +                      {" "}
                    +                      {employee.created_at
                        +                        ? dayjs(employee.created_at).format("DD MMM YYYY")
                    +                        : "—"}
                    +                      {" "}| Mis à jour le :
                    +                      {" "}
                    +                      {employee.updated_at
                        +                        ? dayjs(employee.updated_at).format("DD MMM YYYY")
                    +                        : "—"}
                    +                    </p>
                +                  </div>
            +                </div>
        +              )}
+            </div >
    +          </div >
        +        </div >
            +        <Footer />
            +      </div >
                +    </>
                    +  );
+};
+
    +export default EmployeeDetailsView;
