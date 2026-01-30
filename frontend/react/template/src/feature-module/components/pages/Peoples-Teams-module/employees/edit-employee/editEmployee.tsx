import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Dayjs } from "dayjs";
import { Link, useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import Footer from "../../../../../../core/common/footer/footer";
import { all_routes } from "../../../../../routes/all_routes";
import CommonSelect, { type Option } from "../../../../../../core/common/common-select/commonSelect";
import { DatePicker } from "antd";
import ImageWithBasePath from "../../../../../../core/imageWithBasePath";
import dayjs from "dayjs";
import {
  getEmployee,
  listCountries,
  listCurrencies,
  listDirections,
  listEmploymentTypes,
  listFonctions,
  listLineManagers,
  listOffices,
  listSalaryFrequencies,
  listServices,
  listSites,
  listTeams,
  listTypesContrat,
  updateEmployee,
} from "../../../../../../core/services/employees.service";
import { useTranslation } from "../../../../../../core/i18n";

type EmployeeFormValues = {
  matricule: string;
  first_name: string;
  last_name: string;
  email: string;
  sexe: "M" | "F" | "O";
  date_naissance: string;
  date_embauche: string;
  statut: "actif" | "en_conge" | "quittant" | "inactif";
  site: string;
  direction: string;
  service: string;
  fonction: string;
  type_contrat: string;
  country_of_employment: string;
  job_title: string;
  employment_type: string;
  team: string;
  line_manager: string;
  office_name: string;
  salary_currency: string;
  salary_amount: string;
  salary_frequency: string;
};

const initialFormValues: EmployeeFormValues = {
  matricule: "",
  first_name: "",
  last_name: "",
  email: "",
  sexe: "M",
  date_naissance: "",
  date_embauche: "",
  statut: "actif",
  site: "",
  direction: "",
  service: "",
  fonction: "",
  type_contrat: "",
  country_of_employment: "",
  job_title: "",
  employment_type: "",
  team: "",
  line_manager: "",
  office_name: "",
  salary_currency: "",
  salary_amount: "",
  salary_frequency: "",
};

type ParameterItem = {
  name: string;
  code: string;
  is_active?: boolean;
};

const toOptions = (items: ParameterItem[]) =>
  items
    .filter((item) => item.is_active ?? true)
    .map((item) => ({
      value: item.code || item.name,
      label: item.name,
    }));

const EditEmployee = () => {
  const [formValues, setFormValues] = useState<EmployeeFormValues>(
    initialFormValues
  );
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [sites, setSites] = useState<any[]>([]);
  const [directions, setDirections] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [fonctions, setFonctions] = useState<any[]>([]);
  const [typesContrat, setTypesContrat] = useState<any[]>([]);
  const [teams, setTeams] = useState<Option[]>([]);
  const [offices, setOffices] = useState<Option[]>([]);
  const [currencies, setCurrencies] = useState<Option[]>([]);
  const [countries, setCountries] = useState<Option[]>([]);
  const [employmentTypes, setEmploymentTypes] = useState<Option[]>([]);
  const [salaryFrequencies, setSalaryFrequencies] = useState<Option[]>([]);
  const [lineManagers, setLineManagers] = useState<Option[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusVariant, setStatusVariant] = useState<"success" | "danger">(
    "success"
  );
  const [photoPreview, setPhotoPreview] = useState<string>(
    "assets/img/employees/employee-01.jpg"
  );
  const [referenceLoading, setReferenceLoading] = useState(true);
  const [referenceError, setReferenceError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const employeeId = searchParams.get("id");
  const { t } = useTranslation();
  const formatValue = (value?: string) => value && value.trim() ? value : "—";
  const formattedSalary = formValues.salary_amount
    ? `${formValues.salary_currency ?? ""} ${Number(
        formValues.salary_amount
      ).toLocaleString("fr-FR")}`
    : "—";
  const getSelectValue = (options: Option[], value: string) =>
    options.find((option) => option.value === value) ?? null;

  const handleSelectChange =
    (field: keyof EmployeeFormValues) => (option: Option | null) => {
      const rawValue = option?.value ?? "";
      setFormValues((prev) => ({
        ...prev,
        [field]: rawValue === "Select" ? "" : rawValue,
      }));
    };

  type DateField = "date_naissance" | "date_embauche";

  useEffect(() => {
    const loadOptions = async () => {
      setReferenceLoading(true);
      setReferenceError(null);
      try {
        const [
          fetchedSites,
          fetchedDirections,
          fetchedServices,
          fetchedFonctions,
          fetchedTypes,
          fetchedTeams,
          fetchedOffices,
          fetchedCurrencies,
          fetchedCountries,
          fetchedEmploymentTypes,
          fetchedSalaryFrequencies,
          fetchedLineManagers,
        ] = await Promise.all([
          listSites(),
          listDirections(),
          listServices(),
          listFonctions(),
          listTypesContrat(),
          listTeams(),
          listOffices(),
          listCurrencies(),
          listCountries(),
          listEmploymentTypes(),
          listSalaryFrequencies(),
          listLineManagers(),
        ]);
        setSites(fetchedSites);
        setDirections(fetchedDirections);
        setServices(fetchedServices);
        setFonctions(fetchedFonctions);
        setTypesContrat(fetchedTypes);
        setTeams(toOptions(fetchedTeams));
        setOffices(toOptions(fetchedOffices));
        setCurrencies(toOptions(fetchedCurrencies));
        setCountries(toOptions(fetchedCountries));
        setEmploymentTypes(toOptions(fetchedEmploymentTypes));
        setSalaryFrequencies(toOptions(fetchedSalaryFrequencies));
        setLineManagers(toOptions(fetchedLineManagers));
      } catch (error) {
        console.error("Unable to load employee options", error);
        setReferenceError(
          "Impossible de charger les listes de paramétrage RH pour le formulaire."
        );
      } finally {
        setReferenceLoading(false);
      }
    };
    loadOptions();
  }, []);

  useEffect(() => {
    if (!employeeId) {
      navigate(all_routes.employees);
      return;
    }

    const loadEmployee = async () => {
      try {
        const employee = await getEmployee(employeeId);
        setFormValues({
          matricule: employee.matricule ?? "",
          first_name: employee.first_name ?? "",
          last_name: employee.last_name ?? "",
          email: employee.email ?? "",
          sexe: (employee.sexe as EmployeeFormValues["sexe"]) ?? "M",
          date_naissance: employee.date_naissance ?? "",
          date_embauche: employee.date_embauche ?? "",
          statut: (employee.statut as EmployeeFormValues["statut"]) ?? "actif",
          site: employee.site ? String(employee.site) : "",
          direction: employee.direction ? String(employee.direction) : "",
          service: employee.service ? String(employee.service) : "",
          fonction: employee.fonction ? String(employee.fonction) : "",
          type_contrat: employee.type_contrat
            ? String(employee.type_contrat)
            : "",
          country_of_employment: employee.country_of_employment ?? "",
          job_title: employee.job_title ?? "",
          employment_type: employee.employment_type ?? "",
          team: employee.team ?? "",
          line_manager: employee.line_manager ?? "",
          office_name: employee.office_name ?? "",
          salary_currency: employee.salary_currency ?? "",
          salary_amount: employee.salary_amount
            ? String(employee.salary_amount)
            : "",
          salary_frequency: employee.salary_frequency ?? "",
        });
        setPhotoPreview(
          employee.photo
            ? employee.photo.replace(/^\//, "")
            : "assets/img/employees/employee-01.jpg"
        );
        setStatusMessage(null);
      } catch (error) {
        console.error("Unable to load employee", error);
        setStatusVariant("danger");
        setStatusMessage("Impossible de charger cet employé.");
      }
    };

    loadEmployee();
  }, [employeeId, navigate]);

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDateChange = (field: DateField, date: Dayjs | null) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: date ? date.format("YYYY-MM-DD") : "",
    }));
  };

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    setPhotoFile(event.target.files?.[0] ?? null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = new FormData();
    Object.entries(formValues).forEach(([key, value]) => {
      if (value) {
        payload.append(key, value);
      }
    });
    if (photoFile) {
      payload.append("photo", photoFile);
    }
    if (!employeeId) {
      setStatusVariant("danger");
      setStatusMessage("Identifiant d'employé manquant.");
      return;
    }
    try {
      const updatedEmployee = await updateEmployee(employeeId, payload);
      setStatusVariant("success");
      setStatusMessage("Employé mis à jour avec succès.");
      if (updatedEmployee.photo) {
        setPhotoPreview(updatedEmployee.photo.replace(/^\//, ""));
      } else if (photoFile) {
        setPhotoPreview(URL.createObjectURL(photoFile));
      }
    } catch (error) {
      console.error("Impossible de mettre à jour l'employé", error);
      setStatusVariant("danger");
      if (error instanceof Error) {
        setStatusMessage(error.message);
      } else {
        setStatusMessage("Une erreur est survenue pendant la mise à jour.");
      }
    }
  };
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <div>
                <h6 className="mb-3 fs-14">
                    <Link to={all_routes.employees}>
                      <i className="ti ti-arrow-left me-1" />
                      {t("common.employees")}
                    </Link>
                </h6>
                <form onSubmit={handleSubmit}>
                  {statusMessage && (
                    <div className={`alert alert-${statusVariant} mb-3`}>
                      {statusMessage}
                    </div>
                  )}
                  {referenceLoading && (
                    <div className="alert alert-info mb-3">
                      Chargement des listes de paramétrage RH...
                    </div>
                  )}
                  {referenceError && (
                    <div className="alert alert-warning mb-3">
                      {referenceError}
                    </div>
                  )}
                  <div className="card rounded-0 mb-3">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">
                        {t("employees.detail.section.identity")}
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.matricule")}</p>
                          <h6>{formatValue(formValues.matricule)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.firstName")}</p>
                          <h6>{formatValue(formValues.first_name)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.lastName")}</p>
                          <h6>{formatValue(formValues.last_name)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.email")}</p>
                          <h6>{formatValue(formValues.email)}</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-0 mb-3">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">
                        {t("employees.detail.section.organization")}
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.site")}</p>
                          <h6>{formatValue(formValues.site)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.direction")}</p>
                          <h6>{formatValue(formValues.direction)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.service")}</p>
                          <h6>{formatValue(formValues.service)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.typeContrat")}</p>
                          <h6>{formatValue(formValues.type_contrat)}</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-0 mb-3">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">
                        {t("employees.detail.section.rh")}
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-3">
                          <p className="text-muted mb-1">
                            {t("employees.form.countryOfEmployment")}
                          </p>
                          <h6>{formatValue(formValues.country_of_employment)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.jobTitle")}</p>
                          <h6>{formatValue(formValues.job_title)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">
                            {t("employees.form.employmentType")}
                          </p>
                          <h6>{formatValue(formValues.employment_type)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">{t("employees.form.team")}</p>
                          <h6>{formatValue(formValues.team)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">
                            {t("employees.form.lineManager")}
                          </p>
                          <h6>{formatValue(formValues.line_manager)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">
                            {t("employees.form.officeName")}
                          </p>
                          <h6>{formatValue(formValues.office_name)}</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-0 mb-3">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">
                        {t("employees.detail.section.salary")}
                      </h6>
                    </div>
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-3">
                          <p className="text-muted mb-1">
                            {t("employees.form.currency")}
                          </p>
                          <h6>{formatValue(formValues.salary_currency)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">
                            {t("employees.form.amount")}
                          </p>
                          <h6>{formatValue(formValues.salary_amount)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">
                            {t("employees.form.frequency")}
                          </p>
                          <h6>{formatValue(formValues.salary_frequency)}</h6>
                        </div>
                        <div className="col-md-3">
                          <p className="text-muted mb-1">
                            {t("employees.form.employmentType")}
                          </p>
                          <h6>{formatValue(formValues.employment_type)}</h6>
                        </div>
                      </div>
                      <p className="mt-3">
                        <strong>{t("employees.table.salary")} :</strong>{" "}
                        {formattedSalary}
                      </p>
                    </div>
                  </div>
                  <div className="card rounded-0">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">
                        {t("employees.addSection.basic")}
                      </h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body">
                      <div>
                        <label className="form-label">
                          {t("employees.form.image")}
                        </label>
                        <div className="d-flex align-items-center mb-3">
                          <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                            {photoPreview.startsWith("blob:") ? (
                              <img
                                src={photoPreview}
                                className="img-fluid"
                                alt="Employee photo"
                              />
                            ) : (
                              <ImageWithBasePath
                                src={photoPreview}
                                className="img-fluid"
                                alt="Employee photo"
                              />
                            )}
                          </div>
                          <div className="d-inline-flex flex-column align-items-start">
                            <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                              <i className="ti ti-photo me-1" />
                              {t("employees.form.changePhoto")}
                              <input
                                type="file"
                                name="photo"
                                className="form-control image-sign"
                                onChange={handlePhotoChange}
                              />
                            </div>
                            <span className="text-dark fs-12">
                              {t("employees.form.uploadPhotoHint")}
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.firstName")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              name="first_name"
                              className="form-control"
                              value={formValues.first_name}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.lastName")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              name="last_name"
                              className="form-control"
                              value={formValues.last_name}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.email")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="email"
                              name="email"
                              className="form-control"
                              value={formValues.email}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-12">
                          <div className="form-check">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id="customCheck1"
                            />
                            <label
                              className="form-check-label fw-normal"
                              htmlFor="customCheck1"
                            >
                              {t("employees.form.inviteCheckbox")}
                            </label>
                          </div>
                        </div>{" "}
                        {/* end col */}
                      </div>
                      {/* end row */}
                      <div className="row">
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Matricule <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              name="matricule"
                              className="form-control"
                              value={formValues.matricule}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Sexe <span className="text-danger">*</span>
                            </label>
                            <select
                              name="sexe"
                              value={formValues.sexe}
                              onChange={handleInputChange}
                              className="form-select"
                            >
                              <option value="M">Masculin</option>
                              <option value="F">Féminin</option>
                              <option value="O">Autre</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Date de naissance{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <div className="input-group w-auto input-group-flat">
                              <DatePicker
                                className="form-control"
                                suffixIcon={null}
                                value={
                                  formValues.date_naissance
                                    ? dayjs(formValues.date_naissance)
                                    : undefined
                                }
                                onChange={(value) =>
                                  handleDateChange("date_naissance", value)
                                }
                              />
                              <span className="input-group-text">
                                <i className="ti ti-calendar" />
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                  <div className="card rounded-0">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">
                        {t("employees.addSection.organization")}
                      </h6>
                    </div>
                    <div className="card-body pb-0">
                      <div className="row">
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.site")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <select
                              className="form-select"
                              name="site"
                              value={formValues.site}
                              onChange={handleInputChange}
                            >
                              <option value="">
                                {t("employees.form.selectSite")}
                              </option>
                              {sites.map((site) => (
                                <option key={site.id} value={site.id}>
                                  {site.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.direction")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <select
                              className="form-select"
                              name="direction"
                              value={formValues.direction}
                              onChange={handleInputChange}
                            >
                              <option value="">
                                {t("employees.form.selectDirection")}
                              </option>
                              {directions.map((direction) => (
                                <option key={direction.id} value={direction.id}>
                                  {direction.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.service")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <select
                              className="form-select"
                              name="service"
                              value={formValues.service}
                              onChange={handleInputChange}
                            >
                              <option value="">
                                {t("employees.form.selectService")}
                              </option>
                              {services.map((service) => (
                                <option key={service.id} value={service.id}>
                                  {service.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.fonction")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <select
                              className="form-select"
                              name="fonction"
                              value={formValues.fonction}
                              onChange={handleInputChange}
                            >
                              <option value="">
                                {t("employees.form.selectFonction")}
                              </option>
                              {fonctions.map((fonction) => (
                                <option key={fonction.id} value={fonction.id}>
                                  {fonction.title}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.typeContrat")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <select
                              className="form-select"
                              name="type_contrat"
                              value={formValues.type_contrat}
                              onChange={handleInputChange}
                            >
                              <option value="">
                                {t("employees.form.selectTypeContrat")}
                              </option>
                              {typesContrat.map((typeContrat) => (
                                <option key={typeContrat.id} value={typeContrat.id}>
                                  {typeContrat.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="card rounded-0">
                    <div className="card-header">
                      <h6 className="fw-bold mb-0">
                        {t("employees.addSection.employment")}
                      </h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body pb-0">
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.countryOfEmployment")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={countries}
                              className="select"
                              value={getSelectValue(
                                countries,
                                formValues.country_of_employment
                              )}
                              onChange={handleSelectChange("country_of_employment")}
                              isLoading={referenceLoading}
                              isDisabled={referenceLoading}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.dateEmbauche")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <div className="input-group w-auto input-group-flat">
                              <DatePicker
                                className="form-control"
                                suffixIcon={null}
                                value={
                                  formValues.date_embauche
                                    ? dayjs(formValues.date_embauche)
                                    : undefined
                                }
                                onChange={(value) =>
                                  handleDateChange("date_embauche", value)
                                }
                              />
                              <span className="input-group-text">
                                <i className="ti ti-calendar" />
                              </span>
                            </div>
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.jobTitle")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              name="job_title"
                              value={formValues.job_title}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.employmentType")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={employmentTypes}
                              className="select"
                              value={getSelectValue(
                                employmentTypes,
                                formValues.employment_type
                              )}
                              onChange={handleSelectChange("employment_type")}
                              isLoading={referenceLoading}
                              isDisabled={referenceLoading}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>{" "}
                    {/* end card body */}
                  </div>
                  {/* end card */}
                  <div className="card rounded-0">
                    <div className="card-header">
                    <h6 className="fw-bold mb-0">
                      {t("employees.addSection.organization")}
                    </h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body pb-0">
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.teams")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={teams}
                              className="select"
                              value={getSelectValue(teams, formValues.team)}
                              onChange={handleSelectChange("team")}
                              isLoading={referenceLoading}
                              isDisabled={referenceLoading}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.lineManager")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={lineManagers}
                              className="select"
                              value={getSelectValue(
                                lineManagers,
                                formValues.line_manager
                              )}
                              onChange={handleSelectChange("line_manager")}
                              isLoading={referenceLoading}
                              isDisabled={referenceLoading}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.officeName")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={offices}
                              className="select"
                              value={getSelectValue(
                                offices,
                                formValues.office_name
                              )}
                              onChange={handleSelectChange("office_name")}
                              isLoading={referenceLoading}
                              isDisabled={referenceLoading}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                  <div className="card rounded-0">
                    <div className="card-header">
                    <h6 className="fw-bold mb-0">
                      {t("employees.addSection.salary")}
                    </h6>
                    </div>{" "}
                    {/* end card header */}
                    <div className="card-body pb-0">
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.currency")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={currencies}
                              className="select"
                              value={getSelectValue(
                                currencies,
                                formValues.salary_currency
                              )}
                              onChange={handleSelectChange("salary_currency")}
                              isLoading={referenceLoading}
                              isDisabled={referenceLoading}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.amount")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="number"
                              name="salary_amount"
                              className="form-control"
                              value={formValues.salary_amount}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              {t("employees.form.frequency")}{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={salaryFrequencies}
                              className="select"
                              value={getSelectValue(
                                salaryFrequencies,
                                formValues.salary_frequency
                              )}
                              onChange={handleSelectChange("salary_frequency")}
                              isLoading={referenceLoading}
                              isDisabled={referenceLoading}
                            />
                          </div>
                        </div>{" "}
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>{" "}
                    {/* end card body */}
                  </div>{" "}
                  {/* end card */}
                  <div className="d-flex align-items-center justify-content-end">
                    <button type="button" className="btn btn-light me-2">
                      {t("common.actions.cancel")}
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {t("employees.form.updateButton")}
                    </button>
                  </div>
                </form>{" "}
                {/* end form */}
              </div>
            </div>{" "}
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* End Content */}
        {/* Footer Start */}
        <Footer />
        {/* Footer End */}
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default EditEmployee;
