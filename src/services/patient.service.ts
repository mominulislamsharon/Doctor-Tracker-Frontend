import axiosInstance from "@/lib/axios";

const getPatientsByDoctor = async (doctorId: string) => {
  const response = await axiosInstance.get(
    `/doctors/${doctorId}/patients`
  );

  return response.data;
};

export const PatientService = {
  getPatientsByDoctor,
};