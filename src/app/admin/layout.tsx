"use client";

import React, { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopbar from "@/components/admin/AdminTopbar";
import {
  AdminApiError,
  AdminUser,
  DashboardOverview,
  adminFetch,
  clearAdminToken,
  getAdminToken,
} from "@/lib/adminApi";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  const [user, setUser] = useState<AdminUser | null>(null);
  const [unreadEnquiries, setUnreadEnquiries] = useState(0);
  const [authReady, setAuthReady] = useState(isLoginPage);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = useCallback(() => {
    clearAdminToken();
    setUser(null);
    router.replace("/admin/login");
  }, [router]);

  useEffect(() => {
    if (isLoginPage) return;

    const token = getAdminToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    let cancelled = false;
    Promise.all([
      adminFetch<{ success: true; data: { user: AdminUser } }>("/api/v1/auth/me"),
      adminFetch<{ success: true; data: DashboardOverview }>(
        "/api/v1/admin/dashboard"
      ),
    ])
      .then(([meRes, dashRes]) => {
        if (cancelled) return;
        setUser(meRes.data.user);
        setUnreadEnquiries(dashRes.data.counts.newEnquiries);
        setAuthReady(true);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof AdminApiError && err.status === 401) {
          clearAdminToken();
          router.replace("/admin/login");
          return;
        }
        setAuthReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, [isLoginPage, pathname, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#070f23] flex items-center justify-center text-sm font-medium text-slate-300">
        Loading DevSparks Admin...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#070f23] text-slate-100">
      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
        unreadEnquiries={unreadEnquiries}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopbar
          user={user}
          unreadEnquiries={unreadEnquiries}
          onOpenSidebar={() => setSidebarOpen(true)}
          onLogout={handleLogout}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
