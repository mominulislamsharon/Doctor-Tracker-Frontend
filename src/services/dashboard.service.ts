import axiosInstance from "@/lib/axios";
import {
  IDashboardSummaryResponse,
  IDateStatisticsResponse,
  IDoctorStatisticsResponse,
  IRecentPatientsResponse,
} from "@/types/dashboard";

const getSummary = async () => {
  const response =
    await axiosInstance.get<IDashboardSummaryResponse>("/dashboard/summary");

  return response.data;
};

const getDoctorStatistics = async () => {
  const response = await axiosInstance.get<IDoctorStatisticsResponse>(
    "/dashboard/doctor-statistics",
  );

  return response.data;
};

const getDateStatistics = async () => {
  const response = await axiosInstance.get<IDateStatisticsResponse>(
    "/dashboard/date-statistics",
  );

  return response.data;
};

const getRecentPatients = async () => {
  const response = await axiosInstance.get<IRecentPatientsResponse>(
    "/patients",
    {
      params: {
        page: 1,
        limit: 5,
      },
    },
  );

  return response.data;
};

export const DashboardService = {
  getSummary,
  getDoctorStatistics,
  getDateStatistics,
  getRecentPatients,
};
