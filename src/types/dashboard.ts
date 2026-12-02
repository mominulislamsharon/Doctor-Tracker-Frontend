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