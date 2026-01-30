import axios from "axios";
import type { PaginatedResponse } from "./pagination";
import type { TrainingEnrollment } from "./enrollments";

const CERTIFICATES_URL = "/api/v1/training/certificates/";
const TRAINING_URL = "/api/v1/training/trainings/";

export type CertificateStatus = "valid" | "expired";

export interface TrainingCertificate {
  id: number;
  enrollment: number | null;
  certificate_number: string;
  issued_at: string;
  file_url?: string | null;
  status: CertificateStatus;
  generated_by?: number | null;
  enrollment_details?: TrainingEnrollment;
}

export interface TrainingCertificatePayload {
  enrollment: number;
  status?: CertificateStatus;
  certificate_number?: string;
}

export const CERTIFICATE_STATUS_OPTIONS = [
  { value: "valid", label: "Valide" },
  { value: "expired", label: "Expirée" },
];

export const listCertificates = (params: Record<string, unknown> = {}) =>
  axios
    .get<PaginatedResponse<TrainingCertificate>>(CERTIFICATES_URL, { params })
    .then((res) => res.data);

export const getCertificate = (certificateId: number) =>
  axios.get<TrainingCertificate>(`${CERTIFICATES_URL}${certificateId}/`).then((res) => res.data);

export const createCertificate = (payload: TrainingCertificatePayload) =>
  axios.post<TrainingCertificate>(CERTIFICATES_URL, payload).then((res) => res.data);

export const updateCertificate = (
  certificateId: number,
  payload: Partial<TrainingCertificatePayload>
) => axios.patch<TrainingCertificate>(`${CERTIFICATES_URL}${certificateId}/`, payload).then((res) => res.data);

export const deleteCertificate = (certificateId: number) =>
  axios.delete(`${CERTIFICATES_URL}${certificateId}/`).then((res) => res.data);

export const downloadCertificate = (certificateId: number, config = {}) =>
  axios
    .get(`${CERTIFICATES_URL}${certificateId}/download/`, { responseType: "blob", ...config })
    .then((res) => res.data);

export const sendCertificateEmail = (
  certificateId: number,
  payload: Record<string, unknown> = {}
) =>
  axios.post(`${CERTIFICATES_URL}${certificateId}/send-email/`, payload).then((res) => res.data);

export const generateCertificateForTraining = (trainingId: number, employeeId: number) =>
  axios
    .post(`${TRAINING_URL}${trainingId}/certificate/generate/`, { employee_id: employeeId })
    .then((res) => res.data);

export const fetchCertificateForTraining = (trainingId: number, employeeId: number) =>
  axios
    .get(`${TRAINING_URL}${trainingId}/certificate/`, { params: { employee_id: employeeId } })
    .then((res) => res.data);

export const listTrainingCertificates = listCertificates;
export const getTrainingCertificate = getCertificate;
export const createTrainingCertificate = createCertificate;
export const updateTrainingCertificate = updateCertificate;
export const deleteTrainingCertificate = deleteCertificate;

export const certificatesApi = {
  listTrainingCertificates,
  listCertificates,
  getTrainingCertificate,
  getCertificate,
  createTrainingCertificate,
  createCertificate,
  updateTrainingCertificate,
  updateCertificate,
  deleteTrainingCertificate,
  deleteCertificate,
  downloadCertificate,
  sendCertificateEmail,
  generateCertificateForTraining,
  fetchCertificateForTraining,
  CERTIFICATE_STATUS_OPTIONS,
};
