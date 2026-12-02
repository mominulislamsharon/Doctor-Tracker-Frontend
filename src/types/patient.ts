export interface IPatient {
  _id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  condition: string;
  doctor: {
    _id: string;
    name: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface IPatientPayload {
  name: string;
  age: number;
  gender: string;
  phone: string;
  condition: string;
  doctor: string;
}

export interface IPatientResponse {
  success: boolean;
  message: string;
  meta: {
    page: number;
    limit: number;
    totalPatients: number;
    totalPages: number;
  };
  data: IPatient[];
}


