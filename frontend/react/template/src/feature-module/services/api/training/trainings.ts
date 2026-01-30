import axios from "axios";
import type { PaginatedResponse } from "./pagination";
import { normalizePaginatedResponse } from "./pagination";

const BASE_URL = "/api/v1/training/trainings/";
const TRAINING_STATUSES_URL = "/api/v1/training/statuses/";
const TRAINING_MODES_URL = "/api/v1/training/modes/";

export type TrainingStatus = "planned" | "ongoing" | "done" | "cancelled";

export interface Training {
  id: number;
  title: string;
  training_type: number | null;
  training_type_details?: {
    id: number;
    name: string;
  };
  provider: number | null;
  provider_details?: {
    id: number;
    name: string;
  };
  module: number | null;
  module_details?: {
    id: number;
    title: string;
  };
  start_date: string;
  end_date: string;
  location?: string;
  capacity?: number;
  status: TrainingStatus;
  description?: string;
  mode?: string;
  enrollment_count?: number;
  enrollments?: unknown[];
}

export interface TrainingPayload {
  title: string;
  training_type?: number | null;
  provider?: number | null;
  module?: number | null;
  start_date: string;
  end_date: string;
  location?: string;
  capacity?: number | null;
  status?: TrainingStatus;
  description?: string;
}

export type TrainingListResponse = PaginatedResponse<Training>;

export const TRAINING_STATUS_OPTIONS = [
  { value: "planned", label: "Planifiée" },
  { value: "ongoing", label: "En cours" },
  { value: "done", label: "Terminée" },
  { value: "cancelled", label: "Annulée" },
];

export interface ChoiceOption {
  value: string;
  label: string;
}

export const listTrainingStatuses = () =>
  axios.get<ChoiceOption[]>(TRAINING_STATUSES_URL).then((res) => res.data);

export const listTrainingModes = () =>
  axios.get<ChoiceOption[]>(TRAINING_MODES_URL).then((res) => res.data);

export const listFormations = (params: Record<string, unknown> = {}) =>
  axios
    .get<TrainingListResponse | Training[]>(BASE_URL, { params })
    .then((res) => normalizePaginatedResponse(res.data));

export const getFormation = (trainingId: number) =>
  axios.get<Training>(`${BASE_URL}${trainingId}/`).then((res) => res.data);

export const createFormation = (payload: TrainingPayload) =>
  axios.post<Training>(BASE_URL, payload).then((res) => res.data);

export const updateFormation = (trainingId: number, payload: Partial<TrainingPayload>) =>
  axios.patch<Training>(`${BASE_URL}${trainingId}/`, payload).then((res) => res.data);

export const deleteFormation = (trainingId: number) =>
  axios.delete(`${BASE_URL}${trainingId}/`).then((res) => res.data);

// legacy aliases for components still importing trainingsApi
export const listTrainings = listFormations;
export const getTraining = getFormation;
export const createTraining = createFormation;
export const updateTraining = updateFormation;
export const deleteTraining = deleteFormation;

export const trainingsApi = {
  listTrainings,
  listFormations,
  getTraining,
  getFormation,
  createTraining,
  createFormation,
  updateTraining,
  updateFormation,
  deleteTraining,
  deleteFormation,
  TRAINING_STATUS_OPTIONS,
  listTrainingStatuses,
  listTrainingModes,
};

export const formationsApi = {
  listFormations,
  getFormation,
  createFormation,
  updateFormation,
  deleteFormation,
  TRAINING_STATUS_OPTIONS,
};
