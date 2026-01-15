import { base_path } from "../../environment";

const normalizedBasePath = base_path.endsWith("/")
    ? base_path.slice(0, -1)
    : base_path;

const API_BASE = `${normalizedBasePath}/api/v1/leaves`;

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

type QueryParams = Record<string, string | number | boolean | null | undefined>;

const buildQueryString = (params?: QueryParams) => {
    if (!params) {
        return "";
    }
    const entries = Object.entries(params).filter(([, value]) => value !== null && value !== undefined && value !== "");
    if (!entries.length) {
        return "";
    }
    const searchParams = new URLSearchParams();
    entries.forEach(([key, value]) => {
        searchParams.append(key, String(value));
    });
    return `?${searchParams.toString()}`;
};

export const listLeaveRequests = async (params?: QueryParams) => {
    const queryString = buildQueryString(params);
    const response = await fetch(`${buildUrl("requests")}${queryString}`, {
        headers: { Accept: "application/json" },
    });
    const payload = await handleResponse(response);
    return Array.isArray(payload) ? payload : payload.results || [];
};

export const listLeaveTypes = async () => {
    const response = await fetch(buildUrl("types"), {
        headers: { Accept: "application/json" },
    });
    const payload = await handleResponse(response);
    return Array.isArray(payload) ? payload : payload.results || [];
};

export const createLeaveRequest = async (payload: any) => {
    const response = await fetch(buildUrl("requests"), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(payload),
    });
    return handleResponse(response);
};

export const updateLeaveRequest = async (id: number, payload: any) => {
    const response = await fetch(`${buildUrl("requests")}${id}/`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(payload),
    });
    return handleResponse(response);
};

export const deleteLeaveRequest = async (id: number) => {
    const response = await fetch(`${buildUrl("requests")}${id}/`, {
        method: "DELETE",
    });
    if (response.status === 204) return true;
    await handleResponse(response);
    return true;
};

export const createLeaveType = async (payload: any) => {
    const response = await fetch(buildUrl("types"), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(payload),
    });
    return handleResponse(response);
};

export const updateLeaveType = async (id: number, payload: any) => {
    const response = await fetch(`${buildUrl("types")}${id}/`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(payload),
    });
    return handleResponse(response);
};

export const deleteLeaveType = async (id: number) => {
    const response = await fetch(`${buildUrl("types")}${id}/`, {
        method: "DELETE",
    });
    if (response.status === 204) return true;
    await handleResponse(response);
    return true;
};

export const generateLeaveAttestation = async (leaveId: number) => {
    const response = await fetch(
        `${buildUrl("requests")}${leaveId}/attestation/generate/`,
        {
            method: "POST",
            headers: { Accept: "application/json" },
        }
    );
    return handleResponse(response);
};
