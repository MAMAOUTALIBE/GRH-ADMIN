import { base_path } from "../../environment";

const normalizedBasePath = base_path.endsWith("/")
  ? base_path.slice(0, -1)
  : base_path;

const API_BASE = `${normalizedBasePath}/api/v1/employees`;

const parseResponseBody = async (response: Response) => {
  const text = await response.text();
  if (!text) {
    return null;
  }
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

const buildErrorMessage = (payload: unknown, response: Response) => {
  if (typeof payload === "string") {
    return payload;
  }
  if (payload && typeof payload === "object") {
    return Object.entries(payload as Record<string, unknown>)
      .map(([key, value]) => {
        if (Array.isArray(value)) {
          return `${key}: ${value.join(" ")}`;
        }
        return `${key}: ${String(value)}`;
      })
      .join(" | ");
  }
  return response.statusText || `HTTP ${response.status}`;
};

const handleResponse = async (response: Response) => {
  const payload = await parseResponseBody(response);
  if (!response.ok) {
    const errorMessage = buildErrorMessage(payload, response);
    throw new Error(errorMessage);
  }
  return payload;
};

const buildUrl = (resource: string) => `${API_BASE}/${resource}/`;

export const listEmployees = async () => {
  const response = await fetch(buildUrl("employees"), {
    headers: {
      Accept: "application/json",
    },
  });
  const payload = await handleResponse(response);
  if (Array.isArray(payload)) {
    return payload;
  }
  return payload.results ?? [];
};

export const getEmployee = async (id: string | number) => {
  const response = await fetch(`${buildUrl("employees")}${id}/`, {
    headers: { Accept: "application/json" },
  });
  return handleResponse(response);
};

export const createEmployee = async (payload: FormData) => {
  const response = await fetch(buildUrl("employees"), {
    method: "POST",
    body: payload,
  });
  return handleResponse(response);
};

export const updateEmployee = async (id: string | number, payload: FormData) => {
  const response = await fetch(`${buildUrl("employees")}${id}/`, {
    method: "PATCH",
    body: payload,
  });
  return handleResponse(response);
};

export const deleteEmployee = async (id: string | number) => {
  const response = await fetch(`${buildUrl("employees")}${id}/`, {
    method: "DELETE",
  });
  await handleResponse(response);
  return true;
};

// --- Team Services ---

export const createTeam = async (payload: any) => {
  const response = await fetch(buildUrl("teams"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const updateTeam = async (id: string | number, payload: any) => {
  const response = await fetch(`${buildUrl("teams")}${id}/`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const deleteTeam = async (id: string | number) => {
  const response = await fetch(`${buildUrl("teams")}${id}/`, {
    method: "DELETE",
  });
  if (response.status === 204) return true;
  await handleResponse(response);
  return true;
};

// --- OFFICE CRUD ---
export const createOffice = async (payload: any) => {
  const response = await fetch(buildUrl("offices"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const updateOffice = async (id: string | number, payload: any) => {
  const response = await fetch(`${buildUrl("offices")}${id}/`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

export const deleteOffice = async (id: string | number) => {
  const response = await fetch(`${buildUrl("offices")}${id}/`, {
    method: "DELETE",
  });
  if (response.status === 204) return true;
  await handleResponse(response);
  return true;
};
// -------------------

const listResource = async (resource: string) => {
  const response = await fetch(buildUrl(resource), {
    headers: { Accept: "application/json" },
  });
  const payload = await handleResponse(response);
  if (Array.isArray(payload)) {
    return payload;
  }
  return payload.results ?? [];
};

export const listSites = () => listResource("sites");
export const listDirections = () => listResource("directions");
export const listServices = () => listResource("services");
export const listFonctions = () => listResource("fonctions");
export const listTypesContrat = () => listResource("types-contrat");
export const listTeams = () => listResource("teams");
export const listOffices = () => listResource("offices");
export const listCurrencies = () => listResource("currencies");
export const listEmploymentTypes = () => listResource("employment-types");
export const listCountries = () => listResource("countries");
export const listSalaryFrequencies = () => listResource(
  "salary-frequencies"
);
export const listLineManagers = () => listResource("line-managers");
