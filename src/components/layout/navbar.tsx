
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Menu, UserCircle } from "lucide-react";

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const router = useRouter();

  const [adminName] = useState(() => {
    if (typeof window === "undefined") {
      return "Admin";
    }

    const storedAdmin = localStorage.getItem("admin");

    if (storedAdmin) {
      try {
        const admin = JSON.parse(storedAdmin);
        return admin.name || "Admin";
      } catch {
        return "Admin";
      }
    }

    return "Admin";
  });

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("admin");

    router.replace("/login");
  };

  return (
    <div className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-semibold text-slate-900">
            Admin Portal
          </h1>

          <p className="hidden text-xs text-slate-500 sm:block">
            Manage your healthcare records
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-blue-50 p-2 text-blue-600">
            <UserCircle size={22} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">
              {adminName}
            </p>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={17} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
