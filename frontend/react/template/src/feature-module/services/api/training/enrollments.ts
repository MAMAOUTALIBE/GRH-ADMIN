import axios from "axios";
import type { PaginatedResponse } from "./pagination";

const BASE_URL = "/api/v1/training/enrollments/";

export type EnrollmentStatus = "pending" | "approved" | "rejected" | "completed";

export interface TrainingEnrollment {
  id: number;
  training: number;
  employee: number;
  status: EnrollmentStatus;
  notes?: string;
  enrolled_at: string;
  employee_details?: {
    id: number;
    first_name?: string;
    last_name?: string;
    full_name?: string;
  };
  training_title?: string;
}

export interface TrainingEnrollmentPayload {
  training: number;
  employee: number;
  status?: EnrollmentStatus;
  notes?: string;
}

export const ENROLLMENT_STATUS_OPTIONS = [
  { value: "pending", label: "En attente" },
  { value: "approved", label: "Approuvée" },
  { value: "rejected", label: "Rejetée" },
  { value: "completed", label: "Terminée" },
];

export const listEnrollments = (params: Record<string, unknown> = {}) =>
  axios
    .get<PaginatedResponse<TrainingEnrollment>>(BASE_URL, { params })
    .then((res) => res.data);

export const getEnrollment = (enrollmentId: number) =>
  axios.get<TrainingEnrollment>(`${BASE_URL}${enrollmentId}/`).then((res) => res.data);

export const createEnrollment = (payload: TrainingEnrollmentPayload) =>
  axios.post<TrainingEnrollment>(BASE_URL, payload).then((res) => res.data);

export const updateEnrollment = (
  enrollmentId: number,
  payload: Partial<TrainingEnrollmentPayload>
) => axios.patch<TrainingEnrollment>(`${BASE_URL}${enrollmentId}/`, payload).then((res) => res.data);

export const deleteEnrollment = (enrollmentId: number) =>
  axios.delete(`${BASE_URL}${enrollmentId}/`).then((res) => res.data);

export const listTrainingEnrollments = listEnrollments;
export const getTrainingEnrollment = getEnrollment;
export const createTrainingEnrollment = createEnrollment;
export const updateTrainingEnrollment = updateEnrollment;
export const deleteTrainingEnrollment = deleteEnrollment;

export const enrollmentsApi = {
  listTrainingEnrollments,
  listEnrollments,
  getTrainingEnrollment,
  getEnrollment,
  createTrainingEnrollment,
  createEnrollment,
  updateTrainingEnrollment,
  updateEnrollment,
  deleteTrainingEnrollment,
  deleteEnrollment,
  ENROLLMENT_STATUS_OPTIONS,
};
