import axios from "axios";
import type { PaginatedResponse } from "./pagination";
import { normalizePaginatedResponse } from "./pagination";

const BASE_URL = "/api/v1/training/providers/";

export interface TrainingProvider {
  id: number;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  website?: string;
  is_active: boolean;
}

export interface TrainingProviderPayload {
  name: string;
  email: string;
  phone?: string;
  address?: string;
  website?: string;
  is_active?: boolean;
}

export const listProviders = (params: Record<string, unknown> = {}) =>
  axios
    .get<PaginatedResponse<TrainingProvider> | TrainingProvider[]>(BASE_URL, { params })
    .then((res) => normalizePaginatedResponse(res.data));

export const getProvider = (providerId: number) =>
  axios.get<TrainingProvider>(`${BASE_URL}${providerId}/`).then((res) => res.data);

export const createProvider = (payload: TrainingProviderPayload) =>
  axios.post<TrainingProvider>(BASE_URL, payload).then((res) => res.data);

export const updateProvider = (providerId: number, payload: TrainingProviderPayload) =>
  axios.patch<TrainingProvider>(`${BASE_URL}${providerId}/`, payload).then((res) => res.data);

export const deleteProvider = (providerId: number) =>
  axios.delete(`${BASE_URL}${providerId}/`).then((res) => res.data);

export const listTrainingProviders = listProviders;
export const getTrainingProvider = getProvider;
export const createTrainingProvider = createProvider;
export const updateTrainingProvider = updateProvider;
export const deleteTrainingProvider = deleteProvider;

export const providersApi = {
  listTrainingProviders,
  listProviders,
  getTrainingProvider,
  getProvider,
  createTrainingProvider,
  createProvider,
  updateTrainingProvider,
  updateProvider,
  deleteTrainingProvider,
  deleteProvider,
};
