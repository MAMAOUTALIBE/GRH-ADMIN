import axios from "axios";

const API_URL = "/api/v1/training";

export const trainingService = {
  // Trainings
  getTrainings: async () => {
    const response = await axios.get(`${API_URL}/trainings/`);
    return response.data;
  },
  getTraining: async (id: number) => {
    const response = await axios.get(`${API_URL}/trainings/${id}/`);
    return response.data;
  },
  createTraining: async (data: any) => {
    const response = await axios.post(`${API_URL}/trainings/`, data);
    return response.data;
  },
  updateTraining: async (id: number, data: any) => {
    const response = await axios.put(`${API_URL}/trainings/${id}/`, data);
    return response.data;
  },
  patchTraining: async (id: number, data: any) => {
    const response = await axios.patch(`${API_URL}/trainings/${id}/`, data);
    return response.data;
  },
  deleteTraining: async (id: number) => {
    await axios.delete(`${API_URL}/trainings/${id}/`);
  },

  // Training Types
  getTrainingTypes: async () => {
    const response = await axios.get(`${API_URL}/types/`);
    return response.data;
  },
  getTrainingType: async (id: number) => {
    const response = await axios.get(`${API_URL}/types/${id}/`);
    return response.data;
  },
  createTrainingType: async (data: any) => {
    const response = await axios.post(`${API_URL}/types/`, data);
    return response.data;
  },
  updateTrainingType: async (id: number, data: any) => {
    const response = await axios.put(`${API_URL}/types/${id}/`, data);
    return response.data;
  },
  deleteTrainingType: async (id: number) => {
    await axios.delete(`${API_URL}/types/${id}/`);
  },

  // Training Providers
  getTrainingProviders: async () => {
    const response = await axios.get(`${API_URL}/providers/`);
    return response.data;
  },

  generateTrainingCertificate: async (trainingId: number, employeeId: number) => {
    const response = await axios.post(
      `${API_URL}/trainings/${trainingId}/certificate/generate/`,
      { employee_id: employeeId }
    );
    return response.data;
  },
  getTrainingCertificate: async (trainingId: number, employeeId: number) => {
    const response = await axios.get(`${API_URL}/trainings/${trainingId}/certificate/`, {
      params: { employee_id: employeeId },
    });
    return response.data;
  },
};
