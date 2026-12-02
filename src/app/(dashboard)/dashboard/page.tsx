"use client";

import { useQuery } from "@tanstack/react-query";
import { Stethoscope, Users } from "lucide-react";
import { DashboardService } from "@/services/dashboard.service";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const DashboardPage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: DashboardService.getSummary,
  });

  const summary = data?.data;

  const statistics = [
    {
      title: "Total Doctors",
      value: summary?.totalDoctors ?? 0,
      description: "Registered doctors",
      icon: Stethoscope,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Patients",
      value: summary?.totalPatients ?? 0,
      description: "Registered patients",
      icon: Users,
      color: "bg-teal-50 text-teal-600",
    },
  ];

  const {
    data: doctorData,
    isLoading: isDoctorLoading,
    isError: isDoctorError,
  } = useQuery({
    queryKey: ["doctor-statistics"],
    queryFn: DashboardService.getDoctorStatistics,
  });

  const doctorStatistics = doctorData?.data ?? [];

  const {
    data: dateData,
    isLoading: isDateLoading,
    isError: isDateError,
  } = useQuery({
    queryKey: ["date-statistics"],
    queryFn: DashboardService.getDateStatistics,
  });

  const dateStatistics = dateData?.data ?? [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Welcome back! Here is your healthcare management overview.
        </p>
      </div>

      {isError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          Failed to load dashboard statistics. Please try again.
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-slate-900">
                    {isLoading ? "..." : item.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={25} />
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-500">{item.description}</p>
            </div>
          );
        })}
      </div>

      {/* Doctor Statistics Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Patients by Doctor
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Overview of patients assigned to each doctor
          </p>
        </div>

        {isDoctorLoading ? (
          <div className="flex h-72 items-center justify-center text-sm text-slate-500">
            Loading doctor statistics...
          </div>
        ) : isDoctorError ? (
          <div className="flex h-72 items-center justify-center text-sm text-red-500">
            Failed to load doctor statistics.
          </div>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={doctorStatistics}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />

                <XAxis type="number" allowDecimals={false} />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={130}
                  tick={{ fontSize: 12 }}
                />

                <Tooltip />

                <Bar
                  dataKey="totalPatients"
                  fill="#2563EB"
                  radius={[0, 6, 6, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Date Statistics Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-slate-900">
            Patient Registration Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Number of patients registered by date
          </p>
        </div>

        {isDateLoading ? (
          <div className="flex h-72 items-center justify-center text-sm text-slate-500">
            Loading date statistics...
          </div>
        ) : isDateError ? (
          <div className="flex h-72 items-center justify-center text-sm text-red-500">
            Failed to load date statistics.
          </div>
        ) : dateStatistics.length === 0 ? (
          <div className="flex h-72 items-center justify-center text-sm text-slate-500">
            No registration data available.
          </div>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dateStatistics}
                margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis dataKey="_id" tick={{ fontSize: 12 }} />

                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />

                <Tooltip />

                <Bar
                  dataKey="totalPatients"
                  fill="#0D9488"
                  radius={[6, 6, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
