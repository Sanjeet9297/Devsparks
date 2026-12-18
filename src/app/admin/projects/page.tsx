"use client";

import React, { useEffect, useRef, useState } from "react";
import { ImagePlus, Plus, Trash2, X } from "lucide-react";
import { ProjectItem, adminFetch } from "@/lib/adminApi";

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 760;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas not supported"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      img.onerror = () => reject(new Error("Invalid image file"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web App");
  const [description, setDescription] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [status, setStatus] = useState<"live" | "draft">("live");
  const [saving, setSaving] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setThumbnailUrl(dataUrl);
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Could not process image."
      );
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setSaving(true);
    setUploadError("");
    try {
      const tags = tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      await adminFetch("/api/v1/admin/projects", {
        method: "POST",
        body: JSON.stringify({
          title: title.trim(),
          category: category.trim(),
          description: description.trim(),
          tags,
          liveUrl: liveUrl.trim(),
          thumbnailUrl: thumbnailUrl.trim(),
          status,
        }),
      });
      setTitle("");
      setDescription("");
      setTagsInput("");
      setLiveUrl("");
      setThumbnailUrl("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      await reload();
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Failed to create project."
      );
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
        <h1 className="font-heading text-2xl font-bold text-white">
          Projects Portfolio
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Publish and manage portfolio projects shown on the dashboard and site.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Project Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. DevSparks ERP"
              className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Category
            </label>
            <input
              type="text"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Description
            </label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview..."
              className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Image URL or Upload
            </label>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={thumbnailUrl.startsWith("data:") ? "Image selected ✓" : thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="https://..."
                readOnly={thumbnailUrl.startsWith("data:")}
                className="w-full min-w-0 rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => void handleFileChange(e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Upload image from device"
                className="px-2.5 py-2 rounded-xl border border-white/15 bg-[#142249] text-slate-200 hover:bg-blue-600/30 cursor-pointer shrink-0"
              >
                <ImagePlus className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="md:col-span-2 flex gap-2">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as "live" | "draft")}
              className="rounded-xl border border-white/10 bg-[#091229] px-2.5 py-2 text-xs font-semibold text-white"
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
              {saving ? "..." : "Add"}
            </button>
          </div>
          <div className="md:col-span-6">
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Technologies (comma separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. Next.js, Node.js, MongoDB, Tailwind"
              className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="md:col-span-6">
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Live Project URL (View Link)
            </label>
            <input
              type="url"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://your-live-project.vercel.app"
              className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {uploadError && (
          <p className="text-xs text-rose-400">{uploadError}</p>
        )}

        {thumbnailUrl && (
          <div className="flex items-center gap-3 pt-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnailUrl}
              alt="Selected preview"
              className="w-20 h-14 object-cover rounded-lg border border-white/15"
            />
            <button
              type="button"
              onClick={() => {
                setThumbnailUrl("");
                if (fileInputRef.current) fileInputRef.current.value = "";
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-rose-400 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Remove image
            </button>
          </div>
        )}
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          <p className="text-xs text-slate-400">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="text-xs text-slate-400">No projects added yet.</p>
        ) : (
          projects.map((p) => (
            <div
              key={p._id}
              className="rounded-2xl bg-[#0d1836] border border-white/10 overflow-hidden shadow-lg flex flex-col justify-between"
            >
              {p.thumbnailUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.thumbnailUrl}
                  alt={p.title}
                  className="w-full h-40 object-cover bg-[#091229]"
                />
              )}
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        p.status === "live"
                          ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                          : "bg-white/5 text-slate-400 border border-white/10"
                      }`}
                    >
                      {p.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleDelete(p._id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 cursor-pointer"
                      aria-label="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] font-semibold text-amber-400">
                    {p.category}
                  </p>
                  <h3 className="font-heading font-bold text-base text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{p.description}</p>
                  {p.tags && p.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#142249] text-slate-200 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-xs font-semibold text-[#f59e0b] hover:underline"
                    >
                      View Live &rarr;
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
