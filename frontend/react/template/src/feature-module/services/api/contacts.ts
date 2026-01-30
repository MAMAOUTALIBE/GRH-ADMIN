import axios from "axios";

const API_ROOT = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
const CONTACTS_BASE = `${API_ROOT}/api/v1/contacts`;

export interface ContactPayload {
  name: string;
  email?: string;
  phone?: string;
}

export interface ContactListItem {
  id: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  avatar_url?: string | null;
}

export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}

export interface ContactListParams {
  search?: string;
  ordering?: string;
  page?: number;
}

export const listContacts = (params?: ContactListParams) =>
  axios
    .get<PaginatedResponse<ContactListItem>>(`${CONTACTS_BASE}/`, { params })
    .then((response) => response.data);

export const getContact = (contactId: number | string) =>
  axios.get<ContactListItem>(`${CONTACTS_BASE}/${contactId}/`).then((response) => response.data);

export const createContact = (payload: ContactPayload) =>
  axios.post<ContactListItem>(`${CONTACTS_BASE}/`, payload).then((response) => response.data);

export const updateContact = (contactId: number | string, payload: Partial<ContactPayload>) =>
  axios.patch<ContactListItem>(`${CONTACTS_BASE}/${contactId}/`, payload).then((response) => response.data);

export const deleteContact = (contactId: number | string) =>
  axios.delete(`${CONTACTS_BASE}/${contactId}/`);
