"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import {
  Search,
  Stethoscope,
  Phone,
  Mail,
  Building2,
  Users,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  UserRound,
  ArrowUpRight,
} from "lucide-react";

import { DoctorService } from "@/services/doctor.service";
import AddDoctorDialog from "@/components/doctors/add-doctor-dialog";
import EditDoctorDialog from "@/components/doctors/edit-doctor-dialog";
import DeleteDoctorDialog from "@/components/doctors/delete-doctor-dialog";

// Each doctor will have a fixed profile image
const doctorImages: Record<string, string> = {
  "6b0f58a49d0e1914320c0c98":
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",

  "6b0f50f49d0e1914320c0c97":
    "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",

  "6b0ef2072777359e66b70dbe":
    "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",

  "6b0ef1ed2777359e66b70dbd":
    "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
};

const DoctorsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("all");
  const [page, setPage] = useState(1);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // Wait 400ms after typing before searching
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Load doctors from the backend
  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: [
      "doctors",
      page,
      debouncedSearch,
      selectedSpecialization,
      dateFrom,
      dateTo,
    ],
    queryFn: () =>
      DoctorService.getAllDoctors({
        page,
        limit: 10,
        search: debouncedSearch,
        specialization:
          selectedSpecialization === "all" ? "" : selectedSpecialization,
        dateFrom,
        dateTo,
      }),
    placeholderData: (previousData) => previousData,
  });

  const doctors = data?.data || [];
  const meta = data?.meta;

  // Get available specializations from returned doctors
  const specializations = Array.from(
    new Set(doctors.map((doctor) => doctor.specialization)),
  );

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  const handleSpecializationChange = (value: string) => {
    setSelectedSpecialization(value);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-blue-600">
            <Stethoscope size={17} />
            <span className="font-medium">Doctor Management</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Doctor List
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View and manage all registered doctors in one place.
          </p>
        </div>

        {/* Add Doctor Dialog */}
        <AddDoctorDialog />
      </div>

      {/* Summary and Search Section */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3">
              <Users size={22} className="text-blue-600" />
            </div>

            <div>
              <p className="text-sm text-slate-500">Total Registered Doctors</p>

              <h2 className="text-2xl font-bold text-slate-900">
                {meta?.totalDoctors ?? 0}
              </h2>
            </div>
          </div>

          <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
            Doctor Directory
          </span>
        </div>

        <div className="flex flex-col flex-wrap gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-end">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search doctor, hospital, phone or email..."
              value={searchTerm}
              onChange={(event) => handleSearchChange(event.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Specialization Filter */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={18} className="text-slate-500" />

            <select
              value={selectedSpecialization}
              onChange={(event) =>
                handleSpecializationChange(event.target.value)
              }
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:w-52"
            >
              <option value="all">All Specializations</option>

              {specializations.map((specialization) => (
                <option key={specialization} value={specialization}>
                  {specialization}
                </option>
              ))}
            </select>
          </div>

          {/* Date From Filter */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500">
              From Date
            </label>

            <input
              type="date"
              value={dateFrom}
              max={dateTo || undefined}
              onChange={(event) => {
                setDateFrom(event.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {/* Date To Filter */}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500">
              To Date
            </label>

            <input
              type="date"
              value={dateTo}
              min={dateFrom || undefined}
              onChange={(event) => {
                setDateTo(event.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Section Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">All Doctors</h2>

          <p className="mt-1 text-sm text-slate-500">
            {meta?.totalDoctors ?? 0} doctors found
          </p>
        </div>

        {isFetching && !isLoading && (
          <span className="text-xs text-blue-600">Updating...</span>
        )}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse rounded-xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center text-sm text-red-600">
          Failed to load doctors. Please check your connection and try again.
        </div>
      )}

      {/* Doctor Cards */}
      {!isLoading && !isError && (
        <>
          {doctors.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {doctors.map((doctor) => (
                <div
                  key={doctor._id}
                  className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  {/* Card Top */}
                  <div className="p-5">
                    <div className="flex items-start gap-4">
                      {/* Doctor Image */}
                      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-blue-50">
                        <img
                          src={
                            doctorImages[doctor._id] ||
                            "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop"
                          }
                          alt={doctor.name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      </div>

                      {/* Doctor Details */}
                      <div className="min-w-0 flex-1 pt-1">
                        <Link
                          href={`/doctors/${doctor._id}`}
                          className="after:absolute after:inset-0 after:z-0"
                          aria-label={`View ${doctor.name} details`}
                        />

                        <span className="mt-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                          {doctor.specialization}
                        </span>

                        <div className="mt-3 flex items-start gap-1.5 text-xs leading-5 text-slate-500">
                          <Building2
                            size={14}
                            className="mt-0.5 shrink-0 text-slate-400"
                          />

                          <span>{doctor.hospital}</span>
                        </div>
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                      <div className="flex items-center gap-3 text-sm text-slate-600">
                        <div className="rounded-lg bg-slate-50 p-2">
                          <Phone size={15} className="text-slate-500" />
                        </div>

                        <span>{doctor.phone}</span>
                      </div>

                      <div className="flex min-w-0 items-center gap-3 text-sm text-slate-600">
                        <div className="rounded-lg bg-slate-50 p-2">
                          <Mail size={15} className="text-slate-500" />
                        </div>

                        <span className="truncate">{doctor.email}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-5 py-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                      <UserRound size={16} />
                      Doctor Profile
                    </div>

                    <div className="relative z-10 flex items-center gap-2">
                      <EditDoctorDialog doctor={doctor} />

                      <DeleteDoctorDialog doctor={doctor} />

                      <Link
                        href={`/doctors/${doctor._id}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition hover:text-blue-700"
                      >
                        View Details
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
              <UserRound size={38} className="mx-auto text-slate-300" />

              <h3 className="mt-3 font-semibold text-slate-800">
                No doctors found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or specialization filter.
              </p>
            </div>
          )}

          {/* Pagination */}
          {meta && meta.totalPages > 1 && (
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
              <p className="text-sm text-slate-500">
                Page {meta.page} of {meta.totalPages}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page === 1 || isFetching}
                  onClick={() => setPage((current) => current - 1)}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  disabled={page >= meta.totalPages || isFetching}
                  onClick={() => setPage((current) => current + 1)}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default DoctorsPage;
