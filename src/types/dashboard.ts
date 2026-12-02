export interface IDashboardSummary {
  totalDoctors: number;
  totalPatients: number;
}

export interface IDashboardSummaryResponse {
  success: boolean;
  message: string;
  data: IDashboardSummary;
}

export interface IDoctorStatistic {
  _id: string;
  name: string;
  specialization: string;
  totalPatients: number;
}

export interface IDoctorStatisticsResponse {
  success: boolean;
  message: string;
  data: IDoctorStatistic[];
}

export interface IDateStatistic {
  _id: string;
  totalPatients: number;
}

export interface IDateStatisticsResponse {
  success: boolean;
  message: string;
  data: IDateStatistic[];
}

export interface IRecentPatient {
  _id: string;
  name: string;
  age: number;
  gender: string;
  condition: string;
  doctor: {
    name: string;
  };
  createdAt: string;
}

export interface IRecentPatientsResponse {
  success: boolean;
  message: string;
  meta: {
    page: number;
    limit: number;
    totalPatients: number;
    totalPages: number;
  };
  data: IRecentPatient[];
}
