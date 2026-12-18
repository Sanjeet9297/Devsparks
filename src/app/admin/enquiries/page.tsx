"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import InquiryModal from "@/components/admin/InquiryModal";
import {
  EnquiryItem,
  EnquiryStatus,
  PaginationInfo,
  SERVICE_OPTIONS,
  adminFetch,
} from "@/lib/adminApi";

const STATUS_TABS: { value: "all" | EnquiryStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "replied", label: "Replied" },
  { value: "archived", label: "Archived" },
];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: "bg-[#2563eb] text-white",
  read: "bg-slate-700/70 text-slate-200 border border-white/10",
  replied: "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30",
  archived: "bg-white/5 text-slate-400 border border-white/10",
};

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 1,
  });
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<EnquiryItem | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const loadEnquiries = useCallback(async () => {
    const params = new URLSearchParams({
      page: String(page),
      limit: "12",
      status: statusFilter,
      service: serviceFilter,
      sort: sortOrder,
    });
    if (debouncedSearch) params.set("search", debouncedSearch);

    return adminFetch<{
      success: true;
      data: EnquiryItem[];
      pagination: PaginationInfo;
    }>(`/api/v1/admin/enquiries?${params.toString()}`);
  }, [page, statusFilter, serviceFilter, sortOrder, debouncedSearch]);

  useEffect(() => {
    let cancelled = false;
    loadEnquiries()
      .then((res) => {
        if (cancelled) return;
        setEnquiries(res.data);
        setPagination(res.pagination);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [loadEnquiries]);

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const res = await loadEnquiries();
      setEnquiries(res.data);
      setPagination(res.pagination);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (
    id: string,
    updates: { status: EnquiryStatus; adminNotes: string }
  ) => {
    const res = await adminFetch<{ success: true; data: EnquiryItem }>(
      `/api/v1/admin/enquiries/${id}`,
      { method: "PATCH", body: JSON.stringify(updates) }
    );
    setSelected(res.data);
    await handleRefresh();
  };

  const handleDelete = async (id: string) => {
    await adminFetch(`/api/v1/admin/enquiries/${id}`, { method: "DELETE" });
    setSelected(null);
    await handleRefresh();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">
            Enquiries Inbox
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Review and respond to incoming client project requests.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleRefresh()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0d1836] border border-white/10 text-xs font-semibold text-slate-200 hover:border-blue-400/50 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-2xl bg-[#0d1836] border border-white/10 p-4 space-y-3 shadow-lg">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => {
                setStatusFilter(tab.value);
                setPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === tab.value
                  ? "bg-[#2563eb] text-white"
                  : "bg-[#142249] text-slate-300 hover:bg-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, email, or message..."
              className="w-full rounded-xl border border-white/10 bg-[#091229] pl-10 pr-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-4">
            <select
              value={serviceFilter}
              onChange={(e) => {
                setServiceFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-xs sm:text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="all">All services</option>
              {SERVICE_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
              className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-xs sm:text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-[#0d1836] border border-white/10 overflow-hidden shadow-lg">
        {loading ? (
          <div className="p-10 text-center text-xs text-slate-400">
            Loading enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="p-10 text-center text-xs text-slate-400">
            No enquiries found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#091229] text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4">Message</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                {enquiries.map((item) => (
                  <tr
                    key={item._id}
                    onClick={() => setSelected(item)}
                    className="hover:bg-white/[0.04] cursor-pointer"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-white">{item.name}</p>
                      <p className="text-xs text-slate-400">{item.email}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-300">
                      {item.service}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <p className="truncate text-xs text-slate-400">
                        {item.message}
                      </p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                          STATUS_BADGE[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-400 whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelected(item);
                          }}
                          className="p-1.5 rounded-lg border border-white/10 text-slate-300 hover:text-blue-400 cursor-pointer"
                          aria-label="View"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm(`Delete enquiry from ${item.name}?`)) {
                              void handleDelete(item._id);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-white/10 text-slate-300 hover:text-rose-400 cursor-pointer"
                          aria-label="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
          <span>
            Page {pagination.page} of {pagination.totalPages} ({pagination.total}{" "}
            total)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={pagination.page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/10 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() =>
                setPage((p) => Math.min(pagination.totalPages, p + 1))
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/10 disabled:opacity-40 cursor-pointer"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <InquiryModal
        key={selected?._id || "closed"}
        enquiry={selected}
        onClose={() => setSelected(null)}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  );
}
