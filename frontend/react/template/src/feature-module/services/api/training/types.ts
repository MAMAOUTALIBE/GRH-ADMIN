import axios from "axios";
import type { PaginatedResponse } from "./pagination";
import { normalizePaginatedResponse } from "./pagination";

const BASE_URL = "/api/v1/training/types/";

export interface TrainingType {
  id: number;
  name: string;
  description?: string;
  is_active: boolean;
}

export interface TrainingTypePayload {
  name: string;
  description?: string;
  is_active?: boolean;
}

export const listTypes = (params: Record<string, unknown> = {}) =>
  axios
    .get<PaginatedResponse<TrainingType> | TrainingType[]>(BASE_URL, { params })
    .then((res) => normalizePaginatedResponse(res.data));

export const getType = (typeId: number) =>
  axios.get<TrainingType>(`${BASE_URL}${typeId}/`).then((res) => res.data);

export const createType = (payload: TrainingTypePayload) =>
  axios.post<TrainingType>(BASE_URL, payload).then((res) => res.data);

export const updateType = (typeId: number, payload: TrainingTypePayload) =>
  axios.patch<TrainingType>(`${BASE_URL}${typeId}/`, payload).then((res) => res.data);

export const deleteType = (typeId: number) =>
  axios.delete(`${BASE_URL}${typeId}/`).then((res) => res.data);

export const listTrainingTypes = listTypes;
export const getTrainingType = getType;
export const createTrainingType = createType;
export const updateTrainingType = updateType;
export const deleteTrainingType = deleteType;

export const typesApi = {
  listTrainingTypes,
  listTypes,
  getTrainingType,
  getType,
  createTrainingType,
  createType,
  updateTrainingType,
  updateType,
  deleteTrainingType,
  deleteType,
};
