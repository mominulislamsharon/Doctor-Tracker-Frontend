export interface IAdmin {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface ILoginPayload {
  email: string;
  password: string;
}

export interface ILoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    admin: IAdmin;
  };
}