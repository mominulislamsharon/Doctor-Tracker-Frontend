export interface IDoctor {
  _id: string;
  name: string;
  specialization: string;
  hospital: string;
  phone: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface IDoctorResponse {
  success: boolean;
  message: string;
  meta: {
    page: number;
    limit: number;
    totalDoctors: number;
    totalPages: number;
  };
  data: IDoctor[];
}

export interface IDoctorPayload {
  name: string;
  specialization: string;
  hospital: string;
  phone: string;
  email: string;
}

export interface IDoctorQuery {
  page?: number;
  limit?: number;
  search?: string;
  specialization?: string;
  dateFrom?: string;
  dateTo?: string;
}
