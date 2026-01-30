import axios from "axios";
import type { PaginatedResponse } from "./pagination";

const BASE_URL = "/api/v1/training/modules/";

export interface TrainingModule {
  id: number;
  title: string;
  description?: string;
  duration_hours?: number;
  training_type?: number | null;
  training_type_details?: {
    id: number;
    name: string;
  };
  provider?: number | null;
  provider_details?: {
    id: number;
    name: string;
  };
  is_active: boolean;
}

export interface TrainingModulePayload {
  title: string;
  description?: string;
  duration_hours?: number | null;
  training_type?: number | null;
  provider?: number | null;
  is_active?: boolean;
}

export const listModules = (params: Record<string, unknown> = {}) =>
  axios
    .get<PaginatedResponse<TrainingModule>>(BASE_URL, { params })
    .then((res) => res.data);

export const getModule = (moduleId: number) =>
  axios.get<TrainingModule>(`${BASE_URL}${moduleId}/`).then((res) => res.data);

export const createModule = (payload: TrainingModulePayload) =>
  axios.post<TrainingModule>(BASE_URL, payload).then((res) => res.data);

export const updateModule = (moduleId: number, payload: TrainingModulePayload) =>
  axios.patch<TrainingModule>(`${BASE_URL}${moduleId}/`, payload).then((res) => res.data);

export const deleteModule = (moduleId: number) =>
  axios.delete(`${BASE_URL}${moduleId}/`).then((res) => res.data);

export const listTrainingModules = listModules;
export const getTrainingModule = getModule;
export const createTrainingModule = createModule;
export const updateTrainingModule = updateModule;
export const deleteTrainingModule = deleteModule;

export const modulesApi = {
  listTrainingModules,
  listModules,
  getTrainingModule,
  getModule,
  createTrainingModule,
  createModule,
  updateTrainingModule,
  updateModule,
  deleteTrainingModule,
  deleteModule,
};
