import { base_path } from "../../environment";

const normalizedBasePath = base_path.endsWith("/")
    ? base_path.slice(0, -1)
    : base_path;

const API_BASE = `${normalizedBasePath}/api/v1/reviews`;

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

export const listReviews = async () => {
    const response = await fetch(buildUrl("reviews"), {
        headers: { Accept: "application/json" },
    });
    const payload = await handleResponse(response);
    return Array.isArray(payload) ? payload : payload.results || [];
};

export const createReview = async (payload: any) => {
    const response = await fetch(buildUrl("reviews"), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(payload),
    });
    return handleResponse(response);
};

export const updateReview = async (id: number, payload: any) => {
    const response = await fetch(`${buildUrl("reviews")}${id}/`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(payload),
    });
    return handleResponse(response);
};

export const deleteReview = async (id: number) => {
    const response = await fetch(`${buildUrl("reviews")}${id}/`, {
        method: "DELETE",
    });
    if (response.status === 204) return true;
    await handleResponse(response);
    return true;
};

export const listReviewTypes = async () => {
    const response = await fetch(buildUrl("types"), {
        headers: { Accept: "application/json" },
    });
    const payload = await handleResponse(response);
    return Array.isArray(payload) ? payload : payload.results || [];
};

export const createReviewType = async (payload: any) => {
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

export const updateReviewType = async (id: number, payload: any) => {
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

export const deleteReviewType = async (id: number) => {
    const response = await fetch(`${buildUrl("types")}${id}/`, {
        method: "DELETE",
    });
    if (response.status === 204) return true;
    await handleResponse(response);
    return true;
};
