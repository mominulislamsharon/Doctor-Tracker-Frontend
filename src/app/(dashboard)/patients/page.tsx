"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Users, Search, SlidersHorizontal, CalendarDays } from "lucide-react";

import { PatientService } from "@/services/patient.service";
import AddPatientDialog from "@/components/patients/add-patient-dialog";
import EditPatientDialog from "@/components/patients/edit-patient-dialog";
import DeletePatientDialog from "@/components/patients/delete-patient-dialog";

const PatientsPage = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [condition, setCondition] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Search debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch patients
  const {
    data: patientResponse,
    isLoading,
    isError,
  } = useQuery({
    queryKey: [
      "patients",
      page,
      limit,
      debouncedSearch,
      condition,
      startDate,
      endDate,
    ],
    queryFn: () =>
      PatientService.getAllPatients({
        page,
        limit,
        search: debouncedSearch,
        condition,
        startDate,
        endDate,
      }),
  });

  const patients = patientResponse?.data || [];
  const totalPatients = patientResponse?.meta?.totalPatients || 0;
  const totalPages = patientResponse?.meta?.totalPages || 1;

  // Generate page numbers
  const startPage = Math.max(1, page - 2);
  const endPage = Math.min(totalPages, page + 2);

  const pageNumbers = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index,
  );

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Patients</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor all registered patients
          </p>
        </div>

        <AddPatientDialog />
      </div>

      {/* Total Patients */}
      <div className="mb-6 max-w-xs rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Total Patients</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {isLoading ? "..." : totalPatients}
            </h2>
          </div>

          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <Users size={24} />
          </div>
        </div>
      </div>

      {/* Patient List */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-slate-900">All Patients</h2>
          <p className="mt-1 text-sm text-slate-500">
            View and manage patient information
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 lg:flex-row lg:flex-wrap">
          <div className="relative min-w-[200px] flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patients..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Condition Filter */}
          <select
            value={condition}
            onChange={(e) => {
              setCondition(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
          >
            <option value="">All Conditions</option>
            <option value="Fever">Fever</option>
            <option value="Diabetes">Diabetes</option>
            <option value="Heart Disease">Heart Disease</option>
          </select>

          {/* Date Filter */}
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
              <CalendarDays size={17} className="shrink-0 text-slate-400" />

              <input
                type="date"
                value={startDate}
                max={endDate || undefined}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setPage(1);
                }}
                className="w-full min-w-0 text-sm text-slate-600 outline-none"
                aria-label="Start date"
              />
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
              <CalendarDays size={17} className="shrink-0 text-slate-400" />

              <input
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setPage(1);
                }}
                className="w-full min-w-0 text-sm text-slate-600 outline-none"
                aria-label="End date"
              />
            </div>
          </div>

          {(startDate || endDate) && (
            <button
              onClick={() => {
                setStartDate("");
                setEndDate("");
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
            >
              Clear Date
            </button>
          )}

          <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50">
            <SlidersHorizontal size={17} />
            Filters
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Patient</th>
                <th className="px-5 py-4">Age / Gender</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Condition</th>
                <th className="px-5 py-4">Assigned Doctor</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-16 text-center text-sm text-slate-500"
                  >
                    Loading patients...
                  </td>
                </tr>
              ) : isError ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-16 text-center text-sm text-red-500"
                  >
                    Failed to load patients. Please try again.
                  </td>
                </tr>
              ) : patients.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-16 text-center text-sm text-slate-500"
                  >
                    No patients found.
                  </td>
                </tr>
              ) : (
                patients.map((patient) => (
                  <tr
                    key={patient._id}
                    className="border-t border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div className="font-medium text-slate-900">
                        {patient.name}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {patient.age} / {patient.gender}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {patient.phone}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                        {patient.condition}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {patient.doctor?.name || "Not assigned"}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <EditPatientDialog patient={patient} />
                        <DeletePatientDialog patient={patient} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 p-5 lg:flex-row">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <p className="text-sm text-slate-500">
              Page {page} of {totalPages}
            </p>

            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-500">Rows per page:</label>

              <select
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-blue-500"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1 || isLoading}
              onClick={() => setPage((prev) => prev - 1)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                onClick={() => setPage(pageNumber)}
                disabled={isLoading}
                className={`rounded-lg px-3 py-2 text-sm transition ${
                  page === pageNumber
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                {pageNumber}
              </button>
            ))}

            <button
              disabled={page >= totalPages || isLoading}
              onClick={() => setPage((prev) => prev + 1)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientsPage;
