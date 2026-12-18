"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { BlogItem, adminFetch } from "@/lib/adminApi";

export default function BlogsAdminPage() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Engineering");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  const reload = async () => {
    const res = await adminFetch<{ success: true; data: BlogItem[] }>(
      "/api/v1/admin/blogs"
    );
    setBlogs(res.data);
  };

  useEffect(() => {
    adminFetch<{ success: true; data: BlogItem[] }>("/api/v1/admin/blogs")
      .then((res) => setBlogs(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !content.trim()) return;
    setSaving(true);
    try {
      const slug = title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      await adminFetch("/api/v1/admin/blogs", {
        method: "POST",
        body: JSON.stringify({
          title: title.trim(),
          slug: slug || `post-${Date.now()}`,
          category,
          summary: summary.trim(),
          content: content.trim(),
          status: "published",
        }),
      });
      setTitle("");
      setSummary("");
      setContent("");
      await reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this blog post?")) return;
    await adminFetch(`/api/v1/admin/blogs/${id}`, { method: "DELETE" });
    await reload();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">
          Blogs &amp; Articles
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Write and publish engineering articles for DevSparks.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg space-y-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Article title..."
            className="md:col-span-2 rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Category"
            className="rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <input
          type="text"
          required
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Short summary..."
          className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
        />
        <textarea
          rows={3}
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Article content (min 10 characters)..."
          className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {saving ? "Publishing..." : "Publish Post"}
        </button>
      </form>

      <div className="space-y-3">
        {loading ? (
          <p className="text-xs text-slate-400">Loading blogs...</p>
        ) : blogs.length === 0 ? (
          <p className="text-xs text-slate-400">No blog posts yet.</p>
        ) : (
          blogs.map((b) => (
            <div
              key={b._id}
              className="rounded-2xl bg-[#0d1836] border border-white/10 p-4 shadow-lg flex items-start justify-between gap-4"
            >
              <div>
                <span className="text-[11px] font-bold text-emerald-400 uppercase">
                  {b.category} &bull; {b.status}
                </span>
                <h3 className="font-heading font-bold text-base text-white">
                  {b.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1">{b.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleDelete(b._id)}
                className="p-2 rounded-lg text-slate-400 hover:text-rose-400 cursor-pointer"
                aria-label="Delete blog"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
