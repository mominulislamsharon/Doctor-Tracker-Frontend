import axiosInstance from "@/lib/axios";
import { ILoginPayload, ILoginResponse } from "@/types/auth";

const loginAdmin = async (payload: ILoginPayload) => {
  const response = await axiosInstance.post<ILoginResponse>(
    "/auth/login",
    payload,
  );

  return response.data;
};

export const AuthService = {
  loginAdmin,
};
