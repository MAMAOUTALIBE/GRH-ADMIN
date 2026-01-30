import { base_path } from "../../environment";

const normalizedBasePath = base_path.endsWith("/")
    ? base_path.slice(0, -1)
    : base_path;

const API_V1 = `${normalizedBasePath}/api/v1`;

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

export const listMissions = async () => {
    const response = await fetch(`${API_V1}/missions/`, {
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

export const getEmployeeMissions = async (employeeId: string | number) => {
    const response = await fetch(`${API_V1}/employees/${employeeId}/missions/`, {
        headers: {
            Accept: "application/json",
        },
    });
    return handleResponse(response);
};

export const createMission = async (employeeId: string | number, payload: any) => {
    const response = await fetch(`${API_V1}/employees/${employeeId}/missions/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(payload),
    });
    return handleResponse(response);
};

export const generateMissionAttestation = async (missionId: string | number) => {
    const response = await fetch(
        `${API_V1}/missions/${missionId}/generate-attestation/`,
        {
            method: "POST",
            headers: { Accept: "application/json" },
        }
    );
    return handleResponse(response);
};

export const getMissionAttestationUrl = async (missionId: string | number) => {
    const response = await fetch(
        `${API_V1}/missions/${missionId}/attestation/`,
        {
            headers: { Accept: "application/json" },
        }
    );
    return handleResponse(response);
};
