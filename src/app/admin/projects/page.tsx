"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { ProjectItem, adminFetch } from "@/lib/adminApi";

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web App");
  const [description, setDescription] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [status, setStatus] = useState<"live" | "draft">("live");
  const [saving, setSaving] = useState(false);

  const reload = async () => {
    const res = await adminFetch<{ success: true; data: ProjectItem[] }>(
      "/api/v1/admin/projects"
    );
    setProjects(res.data);
  };

  useEffect(() => {
    adminFetch<{ success: true; data: ProjectItem[] }>("/api/v1/admin/projects")
      .then((res) => setProjects(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setSaving(true);
    try {
      await adminFetch("/api/v1/admin/projects", {
        method: "POST",
        body: JSON.stringify({
          title: title.trim(),
          category: category.trim(),
          description: description.trim(),
          thumbnailUrl: thumbnailUrl.trim(),
          status,
        }),
      });
      setTitle("");
      setDescription("");
      setThumbnailUrl("");
      await reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this project?")) return;
    await adminFetch(`/api/v1/admin/projects/${id}`, { method: "DELETE" });
    await reload();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          Projects Portfolio
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Publish and manage portfolio projects shown on the dashboard and site.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
      >
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Project Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. DevSparks ERP"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Category
          </label>
          <input
            type="text"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div className="md:col-span-3">
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Description
          </label>
          <input
            type="text"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Brief overview..."
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-600 mb-1">
            Thumbnail URL
          </label>
          <input
            type="url"
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            placeholder="https://..."
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div className="md:col-span-2 flex gap-2">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "live" | "draft")}
            className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs font-semibold"
          >
            <option value="live">Live</option>
            <option value="draft">Draft</option>
          </select>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <p className="text-xs text-slate-500">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="text-xs text-slate-500">No projects added yet.</p>
        ) : (
          projects.map((p) => (
            <div
              key={p._id}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      p.status === "live"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {p.status}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleDelete(p._id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer"
                    aria-label="Delete project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[11px] font-semibold text-indigo-600">
                  {p.category}
                </p>
                <h3 className="font-heading font-bold text-base text-slate-900">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1">{p.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
