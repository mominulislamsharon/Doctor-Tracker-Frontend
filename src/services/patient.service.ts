import axiosInstance from "@/lib/axios";
import { IPatientPayload, IPatientResponse } from "@/types/patient";

interface IPatientQuery {
  page?: number;
  limit?: number;
  search?: string;
  condition?: string;
  startDate?: string;
  endDate?: string;
}

const getAllPatients = async ({
  page = 1,
  limit = 10,
  search = "",
  condition = "",
  startDate = "",
  endDate = "",
}: IPatientQuery = {}) => {
  const response = await axiosInstance.get<IPatientResponse>("/patients", {
    params: {
      page,
      limit,
      ...(search && { search }),
      ...(condition && { condition }),
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
    },
  });

  return response.data;
};

const getPatientsByDoctor = async (doctorId: string) => {
  const response = await axiosInstance.get<IPatientResponse>(
    `/doctors/${doctorId}/patients`,
  );

  return response.data;
};

const createPatient = async (payload: IPatientPayload) => {
  const response = await axiosInstance.post("/patients", payload);
  return response.data;
};

const updatePatient = async (id: string, payload: Partial<IPatientPayload>) => {
  const response = await axiosInstance.patch(`/patients/${id}`, payload);

  return response.data;
};

const deletePatient = async (id: string) => {
  const response = await axiosInstance.delete(`/patients/${id}`);

  return response.data;
};

export const PatientService = {
  getAllPatients,
  getPatientsByDoctor,
  updatePatient,
  deletePatient,
  createPatient,
};
