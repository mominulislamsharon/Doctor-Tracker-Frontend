"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/layout/sidebar";
import Navbar from "@/components/layout/navbar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const subscribe = () => () => {};

const getAuthentication = () => {
  return Boolean(localStorage.getItem("adminToken"));
};

const getServerAuthentication = () => false;

const getHydrationStatus = () => true;

const getServerHydrationStatus = () => false;

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const router = useRouter();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isAuthenticated = useSyncExternalStore(
    subscribe,
    getAuthentication,
    getServerAuthentication,
  );

  const isHydrated = useSyncExternalStore(
    subscribe,
    getHydrationStatus,
    getServerHydrationStatus,
  );

  useEffect(() => {
    if (isHydrated && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isHydrated, isAuthenticated, router]);

  if (!isHydrated || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm font-medium text-slate-500">
          Checking authentication...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="min-h-screen lg:pl-64">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
