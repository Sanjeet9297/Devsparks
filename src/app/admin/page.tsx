"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  Briefcase,
  Calendar,
  Eye,
  FileText,
  Users,
} from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import AnalyticsChart from "@/components/admin/AnalyticsChart";
import RecentEnquiries from "@/components/admin/RecentEnquiries";
import ActivityLogCard from "@/components/admin/ActivityLogCard";
import QuickActions from "@/components/admin/QuickActions";
import InquiryModal from "@/components/admin/InquiryModal";
import {
  AdminUser,
  DashboardOverview,
  EnquiryItem,
  EnquiryStatus,
  adminFetch,
  getCachedAdminUser,
} from "@/lib/adminApi";

const DASHBOARD_CACHE_KEY = "devsparks_admin_dashboard_v1";

export default function AdminDashboardPage() {
  const [user] = useState<AdminUser | null>(() => getCachedAdminUser());
  const [overview, setOverview] = useState<DashboardOverview | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const cached = sessionStorage.getItem(DASHBOARD_CACHE_KEY);
      return cached ? (JSON.parse(cached) as DashboardOverview) : null;
    } catch {
      return null;
    }
  });
  const [dateRange, setDateRange] = useState("30d");
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryItem | null>(
    null
  );

  const reloadOverview = useCallback(async () => {
    const dashRes = await adminFetch<{ success: true; data: DashboardOverview }>(
      "/api/v1/admin/dashboard"
    );
    setOverview(dashRes.data);
    try {
      sessionStorage.setItem(DASHBOARD_CACHE_KEY, JSON.stringify(dashRes.data));
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    adminFetch<{ success: true; data: DashboardOverview }>(
      "/api/v1/admin/dashboard"
    )
      .then((dashRes) => {
        if (cancelled) return;
        setOverview(dashRes.data);
        try {
          sessionStorage.setItem(
            DASHBOARD_CACHE_KEY,
            JSON.stringify(dashRes.data)
          );
        } catch {
          // Ignore storage errors
        }
      })
      .catch(() => {
        // Handled by AdminLayout auth guard
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSaveEnquiry = async (
    id: string,
    updates: { status: EnquiryStatus; adminNotes: string }
  ) => {
    const res = await adminFetch<{ success: true; data: EnquiryItem }>(
      `/api/v1/admin/enquiries/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify(updates),
      }
    );
    setSelectedEnquiry(res.data);
    await reloadOverview();
  };

  const handleDeleteEnquiry = async (id: string) => {
    await adminFetch<{ success: true }>(`/api/v1/admin/enquiries/${id}`, {
      method: "DELETE",
    });
    setSelectedEnquiry(null);
    await reloadOverview();
  };

  const firstName = user?.name?.split(" ")[0] || "Sanjeet";
  const counts = overview?.counts;

  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/75 shadow-[0_0_20px_rgba(245,158,11,0.3)] shrink-0">
            <Image
              src="/images/devsparks.jpg"
              alt="DevSparks"
              fill
              className="object-cover"
            />
          </span>
          <div>
            <h1 className="font-heading text-2xl font-bold text-white">
              Welcome back, {firstName}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-300/80">
              Here&apos;s what&apos;s happening with DevSparks today.
            </p>
          </div>
        </div>

        <div className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-[#0a142e]/85 border border-white/15 px-3.5 py-2">
          <Calendar className="w-3.5 h-3.5 text-slate-300" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            aria-label="Date range"
            className="text-xs font-semibold text-slate-200 bg-transparent focus:outline-none cursor-pointer"
          >
            <option value="7d" className="bg-[#0a142e]">Last 7 Days</option>
            <option value="30d" className="bg-[#0a142e]">Last 30 Days</option>
            <option value="90d" className="bg-[#0a142e]">Last 90 Days</option>
          </select>
        </div>
      </div>

      {/* 4 Clickable Gradient KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Enquiries"
          value={counts ? counts.totalEnquiries : "—"}
          subtitle="↑ All time enquiries"
          icon={Users}
          variant="blue"
          href="/admin/enquiries"
        />
        <StatCard
          title="Total Projects"
          value={counts ? counts.totalProjects : "—"}
          subtitle="Portfolio items"
          icon={Briefcase}
          variant="purple"
          href="/admin/projects"
        />
        <StatCard
          title="New Enquiries"
          value={counts ? counts.newEnquiries : "—"}
          subtitle="Needs review"
          icon={Eye}
          variant="green"
          href="/admin/enquiries"
        />
        <StatCard
          title="Total Blogs"
          value={counts ? counts.totalBlogs : "—"}
          subtitle="Published & draft"
          icon={FileText}
          variant="orange"
          href="/admin/blogs"
        />
      </div>

      {/* Middle Row: Analytics + Recent Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <AnalyticsChart />
        </div>
        <div className="lg:col-span-5">
          <RecentEnquiries
            enquiries={overview?.recentEnquiries || []}
            onSelect={(item) => setSelectedEnquiry(item)}
          />
        </div>
      </div>

      {/* Bottom Row: Quick Actions + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6">
          <QuickActions />
        </div>
        <div className="lg:col-span-6">
          <ActivityLogCard logs={overview?.activityLogs || []} />
        </div>
      </div>

      {/* Inquiry Modal */}
      <InquiryModal
        key={selectedEnquiry?._id || "closed"}
        enquiry={selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        onSave={handleSaveEnquiry}
        onDelete={handleDeleteEnquiry}
      />
    </div>
  );
}
