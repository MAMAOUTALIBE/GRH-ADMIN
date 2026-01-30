import { DatePicker } from "antd";
import { Link, useLocation } from "react-router-dom";
import { all_routes } from "../../../../routes/all_routes";

const ReportCommonFilter = () => {
  const location = useLocation();

  const getAccentClass = (path: string) => {
    if (path.includes('/team-report') || path.includes('/team-personal-report')) return 'accent-primary';
    if (path.includes('/leave-report')) return 'accent-success';
    if (path.includes('/payroll-report')) return 'accent-warning';
    if (path.includes('/contact-report')) return 'accent-info';
    if (path.includes('/email-report')) return 'accent-danger';
    if (path.includes('/security-report')) return 'accent-dark';
    if (path.includes('/work-from-home-report')) return 'accent-purple';
    return 'accent-primary';
  };

  const accentClass = getAccentClass(location.pathname);

  return (
    <div>
      <div className="d-flex align-items-center flex-wrap row-gap-2 mb-3">
        <Link
          to={all_routes.teamReport}
          className={`btn btn-sm nav-pill-custom pill-primary ${(location.pathname === '/team-report' || location.pathname === '/team-personal-report') ? 'active' : ''} fs-14 me-2`}
        >
          Rapport d'équipe
        </Link>
        <Link
          to={all_routes.leaveReport}
          className={`btn btn-sm nav-pill-custom pill-success ${location.pathname === '/leave-report' ? 'active' : ''} fs-14 me-2`}
        >
          Rapport de congés
        </Link>
        <Link
          to={all_routes.payrollReport}
          className={`btn btn-sm nav-pill-custom pill-warning ${location.pathname === '/payroll-report' ? 'active' : ''} fs-14 me-2`}
        >
          Rapport de paie
        </Link>
        <Link
          to={all_routes.contactReport}
          className={`btn btn-sm nav-pill-custom pill-info ${location.pathname === '/contact-report' ? 'active' : ''} fs-14 me-2`}
        >
          Rapport de contact
        </Link>
        <Link
          to={all_routes.emailReport}
          className={`btn btn-sm nav-pill-custom pill-danger ${location.pathname === '/email-report' ? 'active' : ''} fs-14 me-2`}
        >
          Rapport d'email
        </Link>
        <Link
          to={all_routes.securityReport}
          className={`btn btn-sm nav-pill-custom pill-dark ${location.pathname === '/security-report' ? 'active' : ''} fs-14 me-2`}
        >
          Rapport de sécurité
        </Link>
        <Link
          to={all_routes.workFromHomeReport}
          className={`btn btn-sm nav-pill-custom pill-purple ${location.pathname === '/work-from-home-report' ? 'active' : ''} fs-14 me-2`}
        >
          Rapport Télétravail
        </Link>
      </div>
      <div className={`card shadow card-accent ${accentClass}`}>
        <div className="card-body">
          <form action="#">
            <div className="row align-items-end gy-3 gx-2">
              <div className="col-md-9">
                <div className="row gy-3 gx-2">
                  <div className="col-md-6">
                    <div>
                      <label className="form-label">De</label>
                      <div className="input-group w-auto input-group-flat">
                        <DatePicker
                          className="form-control"
                          suffixIcon={null}
                          placeholder="Sélectionner une date"
                        />

                        <span className="input-group-text">
                          <i className="ti ti-calendar" />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div>
                      <label className="form-label">À</label>
                      <div className="input-group w-auto input-group-flat">
                        <DatePicker
                          className="form-control"
                          suffixIcon={null}
                          placeholder="Sélectionner une date"
                        />
                        <span className="input-group-text">
                          <i className="ti ti-calendar" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div>
                  <button
                    type="submit"
                    className="btn btn-dark w-100 btn-lg rounded"
                  >
                    Appliquer le filtre
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReportCommonFilter;
