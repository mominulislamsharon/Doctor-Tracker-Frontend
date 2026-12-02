import axiosInstance from "@/lib/axios";
import { IDoctorPayload, IDoctorQuery, IDoctorResponse } from "@/types/doctor";

const createDoctor = async (payload: IDoctorPayload) => {
  const response = await axiosInstance.post("/doctors", payload);

  return response.data;
};

const getAllDoctors = async ({
  page = 1,
  limit = 10,
  search = "",
  specialization = "",
  dateFrom = "",
  dateTo = "",
}: IDoctorQuery = {}) => {
  const response = await axiosInstance.get<IDoctorResponse>("/doctors", {
    params: {
      page,
      limit,
      ...(search && { search }),
      ...(specialization && { specialization }),
      ...(dateFrom && { dateFrom }),
      ...(dateTo && { dateTo }),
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
