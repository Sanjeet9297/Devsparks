"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Mail,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { EnquiryItem, EnquiryStatus } from "@/lib/adminApi";

interface InquiryModalProps {
  enquiry: EnquiryItem | null;
  onClose: () => void;
  onSave: (
    id: string,
    updates: { status: EnquiryStatus; adminNotes: string }
  ) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "replied", label: "Replied" },
  { value: "archived", label: "Archived" },
];

export default function InquiryModal({
  enquiry,
  onClose,
  onSave,
  onDelete,
}: InquiryModalProps) {
  const [status, setStatus] = useState<EnquiryStatus>(enquiry?.status || "new");
  const [adminNotes, setAdminNotes] = useState(enquiry?.adminNotes || "");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  if (!enquiry) return null;

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      await onSave(enquiry._id, { status, adminNotes });
      setFeedback({ type: "success", text: "Enquiry updated." });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save changes.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setFeedback(null);
    try {
      await onDelete(enquiry._id);
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to delete enquiry.",
      });
      setDeleting(false);
    }
  };

  const mailtoHref = `mailto:${enquiry.email}?subject=${encodeURIComponent(
    `Re: ${enquiry.service} enquiry — DevSparks`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-xl max-h-[90vh] rounded-2xl bg-[#0d1836] border border-white/10 shadow-2xl flex flex-col overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
        aria-label="Enquiry details"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#f59e0b] block mb-1">
              {enquiry.service}
            </span>
            <h2 className="font-heading text-xl font-bold text-white">
              {enquiry.name}
            </h2>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:underline mt-1"
            >
              <Mail className="w-3.5 h-3.5" />
              {enquiry.email}
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {feedback && (
            <div
              className={`p-3 rounded-xl text-xs flex items-center gap-2 border ${
                feedback.type === "success"
                  ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
                  : "bg-rose-500/15 border-rose-400/30 text-rose-300"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Message
            </h3>
            <div className="rounded-xl border border-white/10 bg-[#091229] p-4 text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
              {enquiry.message}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-white/10 bg-[#091229] p-3">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
                Received
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                <Calendar className="w-3.5 h-3.5 text-blue-400" />
                {new Date(enquiry.createdAt).toLocaleString()}
              </span>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#091229] p-3">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
                Last Updated
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                {new Date(enquiry.updatedAt).toLocaleString()}
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-status"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2"
            >
              Status
            </label>
            <select
              id="enquiry-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as EnquiryStatus)}
              className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="enquiry-notes"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2"
            >
              Internal Admin Notes
            </label>
            <textarea
              id="enquiry-notes"
              rows={4}
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Add follow-up notes, budget estimate, or next steps..."
              className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none resize-y"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#091229] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {confirmDelete ? (
              <>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
                >
                  {deleting ? "Deleting..." : "Confirm Delete"}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  disabled={deleting}
                  className="px-3 py-2 rounded-xl border border-white/15 text-xs font-semibold text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 text-xs font-semibold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 text-xs font-semibold text-slate-200 hover:bg-white/10"
            >
              <Mail className="w-3.5 h-3.5" />
              Reply
            </a>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
