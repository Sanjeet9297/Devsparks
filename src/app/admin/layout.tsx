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
  getCachedAdminUser,
  setCachedAdminUser,
} from "@/lib/adminApi";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const normalizedPath = pathname?.replace(/\/+$/, "") || "";
  const isLoginPage = normalizedPath === "/admin/login";

  const [user, setUser] = useState<AdminUser | null>(() =>
    getCachedAdminUser()
  );
  const [unreadEnquiries, setUnreadEnquiries] = useState(0);
  const [hasToken, setHasToken] = useState<boolean>(() =>
    isLoginPage ? true : Boolean(getAdminToken())
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = useCallback(() => {
    clearAdminToken();
    setUser(null);
    router.replace("/admin/login");
  }, [router]);

  useEffect(() => {
    if (isLoginPage) return;

    let meta = document.querySelector('meta[name="robots"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "robots");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "noindex, nofollow");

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
        setHasToken(true);
        setUser(meRes.data.user);
        setCachedAdminUser(meRes.data.user);
        setUnreadEnquiries(dashRes.data.counts.newEnquiries);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err instanceof AdminApiError && err.status === 401) {
          clearAdminToken();
          router.replace("/admin/login");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!hasToken) {
    return null;
  }

  return (
    <div className="h-screen flex bg-[#050c1f] text-slate-100 relative overflow-hidden">
      {/* Ambient Blue & Orange Glow Streaks */}
      <div className="fixed -top-24 right-1/4 w-[480px] h-[480px] rounded-full bg-blue-600/20 blur-[130px] pointer-events-none" />
      <div className="fixed top-1/3 -right-24 w-[420px] h-[420px] rounded-full bg-orange-500/20 blur-[130px] pointer-events-none" />
      <div className="fixed -bottom-24 right-1/3 w-[380px] h-[380px] rounded-full bg-orange-500/15 blur-[120px] pointer-events-none" />

      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
        unreadEnquiries={unreadEnquiries}
      />

      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto relative z-10">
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
