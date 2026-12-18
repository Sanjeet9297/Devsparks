"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Briefcase,
  FileText,
  Mail,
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
  getInitials,
} from "@/lib/adminApi";

export default function AdminDashboardPage() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [dateRange, setDateRange] = useState("30d");
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryItem | null>(
    null
  );

  const reloadOverview = useCallback(async () => {
    const [meRes, dashRes] = await Promise.all([
      adminFetch<{ success: true; data: { user: AdminUser } }>("/api/v1/auth/me"),
      adminFetch<{ success: true; data: DashboardOverview }>(
        "/api/v1/admin/dashboard"
      ),
    ]);
    setUser(meRes.data.user);
    setOverview(dashRes.data);
  }, []);

  useEffect(() => {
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
        setOverview(dashRes.data);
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
          <span className="w-11 h-11 rounded-full bg-gradient-to-br from-[#2563eb] to-[#f59e0b] text-white font-bold text-sm flex items-center justify-center shrink-0">
            {getInitials(user?.name || "Sanjeet Kumar")}
          </span>
          <div>
            <h1 className="font-heading text-2xl font-bold text-white">
              Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Welcome back, {firstName}! Here&apos;s what&apos;s happening with DevSparks.
            </p>
          </div>
        </div>

        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          aria-label="Date range"
          className="self-start sm:self-auto rounded-xl bg-[#0d1836] border border-white/10 px-3.5 py-2 text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
        >
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="90d">Last 90 Days</option>
        </select>
      </div>

      {/* 4 Gradient KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Enquiries"
          value={counts ? counts.totalEnquiries : "—"}
          subtitle="All time"
          icon={Users}
          variant="blue"
        />
        <StatCard
          title="Total Projects"
          value={counts ? counts.totalProjects : "—"}
          subtitle="Portfolio"
          icon={Briefcase}
          variant="purple"
        />
        <StatCard
          title="New Enquiries"
          value={counts ? counts.newEnquiries : "—"}
          subtitle="Needs review"
          icon={Mail}
          variant="green"
        />
        <StatCard
          title="Total Blogs"
          value={counts ? counts.totalBlogs : "—"}
          subtitle="Published & draft"
          icon={FileText}
          variant="orange"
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
