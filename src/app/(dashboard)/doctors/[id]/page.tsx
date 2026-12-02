"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import {
  ArrowLeft,
  Stethoscope,
  Building2,
  Phone,
  Mail,
  Users,
  UserRound,
  CalendarDays,
} from "lucide-react";
import { format } from "date-fns";

import { DoctorService } from "@/services/doctor.service";
import { PatientService } from "@/services/patient.service";
import AddPatientDialog from "@/components/patients/add-patient-dialog";
import DeletePatientDialog from "@/components/patients/delete-patient-dialog";

const DoctorDetailsPage = () => {
  const params = useParams();
  const doctorId = params.id as string;

  // Get doctor details
  const {
    data: doctorData,
    isLoading: doctorLoading,
    isError: doctorError,
  } = useQuery({
    queryKey: ["doctor", doctorId],
    queryFn: () => DoctorService.getDoctorById(doctorId),
    enabled: !!doctorId,
  });

  // Get patients under this doctor
  const {
    data: patientData,
    isLoading: patientsLoading,
    isError: patientsError,
  } = useQuery({
    queryKey: ["doctor-patients", doctorId],
    queryFn: () => PatientService.getPatientsByDoctor(doctorId),
    enabled: !!doctorId,
  });

  const doctor = doctorData?.data;
  const patients = patientData?.data || [];

  if (doctorLoading) {
    return (
      <div className="space-y-5">
        <div className="h-10 w-48 animate-pulse rounded-lg bg-slate-200" />
        <div className="h-52 animate-pulse rounded-xl bg-white" />
        <div className="h-64 animate-pulse rounded-xl bg-white" />
      </div>
    );
  }

  if (doctorError || !doctor) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="text-sm text-red-600">Failed to load doctor details.</p>

        <Link
          href="/doctors"
          className="mt-4 inline-flex text-sm font-medium text-blue-600"
        >
          Back to Doctors
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        href="/doctors"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={17} />
        Back to Doctors
      </Link>

      {/* Doctor Profile */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-blue-50">
            <Stethoscope size={42} className="text-blue-600" />
          </div>

          <div className="flex-1">
            <p className="text-sm font-medium text-blue-600">Doctor Profile</p>

            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              {doctor.name}
            </h1>

            <span className="mt-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {doctor.specialization}
            </span>
          </div>

          <div className="rounded-xl bg-slate-50 px-5 py-4 text-center">
            <Users size={22} className="mx-auto text-blue-600" />

            <p className="mt-2 text-2xl font-bold text-slate-900">
              {patients.length}
            </p>

            <p className="text-xs text-slate-500">Total Patients</p>
          </div>
        </div>

        {/* Contact Details */}
        <div className="mt-7 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-50 p-3">
              <Building2 size={18} className="text-blue-600" />
            </div>

            <div>
              <p className="text-xs text-slate-500">Hospital</p>
              <p className="text-sm font-medium text-slate-800">
                {doctor.hospital}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-50 p-3">
              <Phone size={18} className="text-blue-600" />
            </div>

            <div>
              <p className="text-xs text-slate-500">Phone Number</p>
              <p className="text-sm font-medium text-slate-800">
                {doctor.phone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-50 p-3">
              <Mail size={18} className="text-blue-600" />
            </div>

            <div>
              <p className="text-xs text-slate-500">Email Address</p>
              <p className="break-all text-sm font-medium text-slate-800">
                {doctor.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-50 p-3">
              <CalendarDays size={18} className="text-blue-600" />
            </div>

            <div>
              <p className="text-xs text-slate-500">Registered Date</p>
              <p className="text-sm font-medium text-slate-800">
                {format(new Date(doctor.createdAt), "dd MMM yyyy")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Patient Section */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Patients</h2>

            <p className="mt-1 text-sm text-slate-500">
              Patients registered under {doctor.name}.
            </p>
          </div>
          <AddPatientDialog doctorId={doctorId} />
        </div>

        {patientsLoading && (
          <div className="h-48 animate-pulse rounded-xl bg-white" />
        )}

        {patientsError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
            Failed to load patients.
          </div>
        )}

        {!patientsLoading &&
          !patientsError &&
          (patients.length > 0 ? (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="divide-y divide-slate-100">
                {patients.map((patient) => (
                  <div
                    key={patient._id}
                    className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50">
                        <UserRound size={20} className="text-blue-600" />
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                          {patient.name}
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          Age: {patient.age} · {patient.gender}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:items-end">
                      <div className="sm:text-right">
                        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                          {patient.condition}
                        </span>

                        <p className="mt-2 text-xs text-slate-500">
                          {format(new Date(patient.createdAt), "dd MMM yyyy")}
                        </p>
                      </div>

                      <DeletePatientDialog patient={patient} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
              <Users size={36} className="mx-auto text-slate-300" />

              <h3 className="mt-3 font-semibold text-slate-800">
                No patients found
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                No patients are registered under this doctor yet.
              </p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default DoctorDetailsPage;
