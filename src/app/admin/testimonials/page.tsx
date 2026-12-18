"use client";

import React, { useEffect, useState } from "react";
import { Plus, Star, Trash2 } from "lucide-react";
import { TestimonialItem, adminFetch } from "@/lib/adminApi";

export default function TestimonialsAdminPage() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [clientName, setClientName] = useState("");
  const [company, setCompany] = useState("");
  const [quote, setQuote] = useState("");
  const [saving, setSaving] = useState(false);

  const reload = async () => {
    const res = await adminFetch<{ success: true; data: TestimonialItem[] }>(
      "/api/v1/admin/testimonials"
    );
    setItems(res.data);
  };

  useEffect(() => {
    adminFetch<{ success: true; data: TestimonialItem[] }>(
      "/api/v1/admin/testimonials"
    )
      .then((res) => setItems(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !quote.trim()) return;
    setSaving(true);
    try {
      await adminFetch("/api/v1/admin/testimonials", {
        method: "POST",
        body: JSON.stringify({
          clientName: clientName.trim(),
          company: company.trim(),
          quote: quote.trim(),
          rating: 5,
        }),
      });
      setClientName("");
      setCompany("");
      setQuote("");
      await reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this testimonial?")) return;
    await adminFetch(`/api/v1/admin/testimonials/${id}`, { method: "DELETE" });
    await reload();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          Testimonials
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Curate client reviews and feedback.
        </p>
      </div>

      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
      >
        <div className="md:col-span-3">
          <input
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Client name"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div className="md:col-span-2">
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div className="md:col-span-5">
          <input
            type="text"
            required
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            placeholder="Client testimonial quote..."
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <p className="text-xs text-slate-500">Loading testimonials...</p>
        ) : items.length === 0 ? (
          <p className="text-xs text-slate-500">No testimonials added yet.</p>
        ) : (
          items.map((t) => (
            <div
              key={t._id}
              className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs flex justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-2">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 italic">&ldquo;{t.quote}&rdquo;</p>
                <p className="text-xs font-bold text-slate-900 mt-3">
                  {t.clientName}{" "}
                  {t.company && (
                    <span className="font-normal text-slate-500">
                      · {t.company}
                    </span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleDelete(t._id)}
                className="self-start p-1.5 rounded-lg text-slate-400 hover:text-rose-600 cursor-pointer"
                aria-label="Delete testimonial"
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
