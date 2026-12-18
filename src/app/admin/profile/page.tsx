"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, KeyRound, Save } from "lucide-react";
import { AdminApiError, AdminUser, adminFetch } from "@/lib/adminApi";

export default function ProfileAdminPage() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    adminFetch<{ success: true; data: { user: AdminUser } }>("/api/v1/auth/me")
      .then((res) => {
        setName(res.data.user.name);
        setTitle(res.data.user.title || "Super Admin");
        setEmail(res.data.user.email);
      });
  }, []);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      await adminFetch("/api/v1/auth/profile", {
        method: "PATCH",
        body: JSON.stringify({ name, title }),
      });
      setFeedback({ type: "success", text: "Profile updated." });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof AdminApiError ? err.message : "Failed to update profile.",
      });
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      await adminFetch("/api/v1/auth/password", {
        method: "PATCH",
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword("");
      setNewPassword("");
      setFeedback({ type: "success", text: "Password updated successfully." });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof AdminApiError ? err.message : "Failed to update password.",
      });
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">
          Admin Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Update your display name, title, and account password.
        </p>
      </div>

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

      <form
        onSubmit={handleProfileSave}
        className="rounded-2xl bg-[#0d1836] border border-white/10 p-6 shadow-lg space-y-4"
      >
        <h2 className="font-heading font-bold text-base text-white">
          Account Details
        </h2>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Email
          </label>
          <input
            type="email"
            disabled
            value={email}
            className="w-full rounded-xl border border-white/10 bg-[#091229]/60 px-3.5 py-2.5 text-sm text-slate-400"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Full Name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Role Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          Save Profile
        </button>
      </form>

      <form
        onSubmit={handlePasswordChange}
        className="rounded-2xl bg-[#0d1836] border border-white/10 p-6 shadow-lg space-y-4"
      >
        <h2 className="font-heading font-bold text-base text-white">
          Change Password
        </h2>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Current Password
          </label>
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            New Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f59e0b] text-slate-950 text-xs font-bold hover:opacity-90 cursor-pointer"
        >
          <KeyRound className="w-4 h-4" />
          Update Password
        </button>
      </form>
    </div>
  );
}
