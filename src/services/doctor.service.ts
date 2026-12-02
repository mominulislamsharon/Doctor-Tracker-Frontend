import axiosInstance from "@/lib/axios";
import { IDoctorPayload, IDoctorResponse } from "@/types/doctor";

interface IDoctorQuery {
  page?: number;
  limit?: number;
  search?: string;
  specialization?: string;
}

const createDoctor = async (payload: IDoctorPayload) => {
  const response = await axiosInstance.post("/doctors", payload);

  return response.data;
};

const getAllDoctors = async ({
  page = 1,
  limit = 10,
  search = "",
  specialization = "",
}: IDoctorQuery = {}) => {
  const response = await axiosInstance.get<IDoctorResponse>("/doctors", {
    params: {
      page,
      limit,
      ...(search && { search }),
      ...(specialization && { specialization }),
    },
  });

  return response.data;
};

const getDoctorById = async (id: string) => {
  const response = await axiosInstance.get(`/doctors/${id}`);
  return response.data;
};

const updateDoctor = async (id: string, payload: Partial<IDoctorPayload>) => {
  const response = await axiosInstance.patch(`/doctors/${id}`, payload);
  return response.data;
};
const deleteDoctor = async (id: string) => {
  const response = await axiosInstance.delete(`/doctors/${id}`);
  return response.data;
};

export const DoctorService = {
  getAllDoctors,
  createDoctor,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
};
