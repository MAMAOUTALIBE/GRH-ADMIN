import { base_path } from "../../environment";

const normalizedBasePath = base_path.endsWith("/")
  ? base_path.slice(0, -1)
  : base_path;

const API_BASE = `${normalizedBasePath}/api/v1/dashboard`;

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
    throw new Error(buildErrorMessage(payload, response));
  }
  return payload;
};

export type DashboardRole = "admin" | "employee";

export const fetchDashboardData = async (role: DashboardRole = "admin") => {
  const params = new URLSearchParams({ role });
  const response = await fetch(`${API_BASE}/?${params.toString()}`, {
    headers: { Accept: "application/json" },
  });
  return handleResponse(response);
};
