"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Wrench } from "lucide-react";
import { ServiceItem, adminFetch } from "@/lib/adminApi";

export default function ServicesAdminPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"active" | "draft">("active");
  const [saving, setSaving] = useState(false);

  const reload = async () => {
    const res = await adminFetch<{ success: true; data: ServiceItem[] }>(
      "/api/v1/admin/services"
    );
    setServices(res.data);
  };

  useEffect(() => {
    adminFetch<{ success: true; data: ServiceItem[] }>("/api/v1/admin/services")
      .then((res) => setServices(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setSaving(true);
    try {
      await adminFetch("/api/v1/admin/services", {
        method: "POST",
        body: JSON.stringify({ title: title.trim(), description: description.trim(), status }),
      });
      setTitle("");
      setDescription("");
      await reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this service?")) return;
    await adminFetch(`/api/v1/admin/services/${id}`, { method: "DELETE" });
    await reload();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">
          Services Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Add or manage the services displayed on DevSparks.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
      >
        <div className="md:col-span-4">
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Service Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. AI & Automation"
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div className="md:col-span-5">
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Description
          </label>
          <input
            type="text"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short service summary..."
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div className="md:col-span-1">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "active" | "draft")}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-2.5 py-2 text-sm text-white"
          >
            <option value="active">Active</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {saving ? "Adding..." : "Add Service"}
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <p className="text-xs text-slate-400">Loading services...</p>
        ) : services.length === 0 ? (
          <p className="text-xs text-slate-400">No services added yet.</p>
        ) : (
          services.map((s) => (
            <div
              key={s._id}
              className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400">
                    <Wrench className="w-3.5 h-3.5" />
                    {s.status.toUpperCase()}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleDelete(s._id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 cursor-pointer"
                    aria-label="Delete service"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-heading font-bold text-base text-white">
                  {s.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
