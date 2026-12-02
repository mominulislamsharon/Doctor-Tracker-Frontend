
"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Stethoscope,
  Users,
  UserRound,
  CalendarDays,
  Activity,
} from "lucide-react";
import { DashboardService } from "@/services/dashboard.service";
import { format } from "date-fns";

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
  // Dashboard summary
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: DashboardService.getSummary,
  });

  const summary = data?.data;

  // Doctor statistics
  const {
    data: doctorData,
    isLoading: isDoctorLoading,
    isError: isDoctorError,
  } = useQuery({
    queryKey: ["doctor-statistics"],
    queryFn: DashboardService.getDoctorStatistics,
  });

  const doctorStatistics = doctorData?.data ?? [];

  // Date statistics
  const {
    data: dateData,
    isLoading: isDateLoading,
    isError: isDateError,
  } = useQuery({
    queryKey: ["date-statistics"],
    queryFn: DashboardService.getDateStatistics,
  });

  const dateStatistics = dateData?.data ?? [];

  // Recent patients
  const {
    data: patientData,
    isLoading: isPatientLoading,
    isError: isPatientError,
  } = useQuery({
    queryKey: ["recent-patients"],
    queryFn: DashboardService.getRecentPatients,
  });

  const recentPatients = patientData?.data ?? [];

  const statistics = [
    {
      title: "Total Doctors",
      value: summary?.totalDoctors ?? 0,
      description: "Registered doctors",
      icon: Stethoscope,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      accent: "bg-blue-500",
    },
    {
      title: "Total Patients",
      value: summary?.totalPatients ?? 0,
      description: "Registered patients",
      icon: Users,
      iconBg: "bg-teal-50",
      iconColor: "text-teal-600",
      accent: "bg-teal-500",
    },
  ];

  return (
    <div className="space-y-8 pb-8">

      {/* Page Heading */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Welcome back! Here is your healthcare management overview.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 shadow-sm">
          <Activity size={17} className="text-blue-600" />
          Healthcare Overview
        </div>
      </div>

      {/* Summary Error */}
      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          Failed to load dashboard statistics. Please try again.
        </div>
      )}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`absolute left-0 top-0 h-full w-1 ${item.accent}`}
              />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                    {isLoading ? "..." : item.value}
                  </h2>

                  <p className="mt-2 text-xs text-slate-500">
                    {item.description}
                  </p>
                </div>

                <div
                  className={`rounded-2xl p-4 ${item.iconBg} ${item.iconColor}`}
                >
                  <Icon size={28} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Doctor Statistics */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Patients by Doctor
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Patients assigned to each doctor
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Stethoscope size={21} />
            </div>
          </div>

          {isDoctorLoading ? (
            <div className="flex h-72 items-center justify-center text-sm text-slate-500">
              Loading doctor statistics...
            </div>
          ) : isDoctorError ? (
            <div className="flex h-72 items-center justify-center text-sm text-red-500">
              Failed to load doctor statistics.
            </div>
          ) : doctorStatistics.length === 0 ? (
            <div className="flex h-72 items-center justify-center text-sm text-slate-500">
              No doctor statistics available.
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={doctorStatistics}
                  layout="vertical"
                  margin={{ top: 5, right: 20, left: 5, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                    stroke="#E2E8F0"
                  />

                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fontSize: 12, fill: "#64748B" }}
                  />

                  <YAxis
                    type="category"
                    dataKey="name"
                    width={125}
                    tick={{ fontSize: 11, fill: "#64748B" }}
                  />

                  <Tooltip
                    cursor={{ fill: "#F1F5F9" }}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #E2E8F0",
                    }}
                  />

                  <Bar
                    dataKey="totalPatients"
                    name="Patients"
                    fill="#2563EB"
                    radius={[0, 6, 6, 0]}
                    barSize={22}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Date Statistics */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Patient Registrations
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Registration activity by date
              </p>
            </div>

            <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
              <CalendarDays size={21} />
            </div>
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
                  margin={{ top: 10, right: 15, left: -15, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />

                  <XAxis
                    dataKey="_id"
                    tick={{ fontSize: 11, fill: "#64748B" }}
                  />

                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 12, fill: "#64748B" }}
                  />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #E2E8F0",
                    }}
                  />

                  <Bar
                    dataKey="totalPatients"
                    name="Patients"
                    fill="#0D9488"
                    radius={[7, 7, 0, 0]}
                    barSize={35}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Recent Patients */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Patients
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Recently registered patients in your system
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
            <Users size={15} />
            Latest Records
          </div>
        </div>

        {isPatientLoading ? (
          <div className="py-12 text-center text-sm text-slate-500">
            Loading patients...
          </div>
        ) : isPatientError ? (
          <div className="py-12 text-center text-sm text-red-500">
            Failed to load patients.
          </div>
        ) : recentPatients.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No patients found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-slate-50">
                <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-6 py-4">Patient</th>
                  <th className="px-6 py-4">Age / Gender</th>
                  <th className="px-6 py-4">Condition</th>
                  <th className="px-6 py-4">Doctor</th>
                  <th className="px-6 py-4">Registered Date</th>
                </tr>
              </thead>

              <tbody>
                {recentPatients.map((patient) => (
                  <tr
                    key={patient._id}
                    className="border-t border-slate-100 transition hover:bg-slate-50/80"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-700">
                          {patient.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="font-semibold text-slate-900">
                            {patient.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            Patient
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {patient.age} years / {patient.gender}
                    </td>

                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                        {patient.condition}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-slate-700">
                        <UserRound size={16} className="text-slate-400" />
                        {patient.doctor?.name ?? "Not assigned"}
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-slate-500">
                      {format(new Date(patient.createdAt), "dd MMM yyyy")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
