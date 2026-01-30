import axios from "axios";

const API_ROOT = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
const CALLS_ROOT = `${API_ROOT}/api/v1/calls`;
const CALLS_LOGS_BASE = `${CALLS_ROOT}/logs`;
const CALLS_STATS_BASE = `${CALLS_ROOT}/stats`;

export type CallDirection = "incoming" | "outgoing";
export type CallStatus = "completed" | "missed" | "voicemail" | "rejected";

export interface ContactSummary {
  id: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  avatar_url?: string | null;
}

export interface CallLogRecord {
  id: number;
  contact?: ContactSummary | null;
  phone_number?: string | null;
  direction: CallDirection;
  status: CallStatus;
  started_at: string;
  duration_seconds?: number | null;
  duration?: string | null;
  notes?: string | null;
}

export interface CallStats {
  total: number;
  incoming: number;
  outgoing: number;
  missed: number;
  completed: number;
  averageDurationSeconds: number;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}

export interface CallLogsParams {
  from?: string;
  to?: string;
  status?: string;
  direction?: string;
  search?: string;
  ordering?: string;
  page?: number;
}

export interface CallLogPayload {
  contact_id?: number | null;
  phone_number?: string;
  direction: CallDirection;
  status: CallStatus;
  started_at: string;
  duration_seconds?: number | null;
  notes?: string;
}

export const listCallLogs = (params?: CallLogsParams) =>
  axios
    .get<PaginatedResponse<CallLogRecord>>(`${CALLS_LOGS_BASE}/`, { params })
    .then((response) => response.data);

export const getCallLog = (callId: number | string) =>
  axios
    .get<CallLogRecord>(`${CALLS_LOGS_BASE}/${callId}/`)
    .then((response) => response.data);

export const createCallLog = (payload: CallLogPayload) =>
  axios.post<CallLogRecord>(`${CALLS_LOGS_BASE}/`, payload).then((response) => response.data);

export const updateCallLog = (callId: number | string, payload: Partial<CallLogPayload>) =>
  axios
    .patch<CallLogRecord>(`${CALLS_LOGS_BASE}/${callId}/`, payload)
    .then((response) => response.data);

export const deleteCallLog = (callId: number | string) =>
  axios.delete(`${CALLS_LOGS_BASE}/${callId}/`);

export const getCallStats = (params?: { from?: string; to?: string }) =>
  axios.get<CallStats>(CALLS_STATS_BASE, { params }).then((response) => response.data);
