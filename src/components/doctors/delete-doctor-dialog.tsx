"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Trash2, X } from "lucide-react";

import { DoctorService } from "@/services/doctor.service";
import { IDoctor } from "@/types/doctor";

interface DeleteDoctorDialogProps {
  doctor: IDoctor;
}

const DeleteDoctorDialog = ({ doctor }: DeleteDoctorDialogProps) => {
  const queryClient = useQueryClient();

  const [isOpen, setIsOpen] = useState(false);

  const { mutate, isPending, error, reset } = useMutation({
    mutationFn: () => DoctorService.deleteDoctor(doctor._id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctors"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });

      setIsOpen(false);
    },
  });

  const handleOpen = () => {
    reset();
    setIsOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
      >
        <Trash2 size={15} />
        Delete
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4"
            onClick={() => !isPending && setIsOpen(false)}
          >
            <div
              className="w-full max-w-md rounded-xl bg-white shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Delete Doctor
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Confirm doctor deletion
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 disabled:opacity-50"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4 p-6">
                <div className="flex gap-3 rounded-lg bg-red-50 p-4">
                  <AlertTriangle size={22} className="shrink-0 text-red-500" />

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Are you sure you want to delete this doctor?
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      <span className="font-semibold">{doctor.name}</span> will
                      be deleted permanently.
                    </p>
                  </div>
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                    {error instanceof Error
                      ? error.message
                      : "Something went wrong."}
                  </p>
                )}

                {/* Modal Footer */}
                <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => mutate()}
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Trash2 size={15} />
                    {isPending ? "Deleting..." : "Delete Doctor"}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};

export default DeleteDoctorDialog;
