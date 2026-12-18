"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { SiteSettingsItem, adminFetch } from "@/lib/adminApi";

export default function SettingsAdminPage() {
  const [form, setForm] = useState<SiteSettingsItem>({
    siteName: "DevSparks",
    tagline: "Build. Innovate. Grow.",
    contactEmail: "hello@devsparks.in",
    instagram: "https://www.instagram.com/devsparks.in/",
    maintenanceMode: false,
  });
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    adminFetch<{ success: true; data: SiteSettingsItem }>(
      "/api/v1/admin/settings"
    ).then((res) => {
      setForm({
        siteName: res.data.siteName || "DevSparks",
        tagline: res.data.tagline || "",
        contactEmail: res.data.contactEmail || "",
        instagram: res.data.instagram || "",
        maintenanceMode: Boolean(res.data.maintenanceMode),
      });
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    try {
      await adminFetch("/api/v1/admin/settings", {
        method: "PATCH",
        body: JSON.stringify(form),
      });
      setSavedMsg("Website settings saved.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">
          Website Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Configure global studio contact details and site preferences.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl bg-[#0d1836] border border-white/10 p-6 shadow-lg space-y-4"
      >
        {savedMsg && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{savedMsg}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Site Name
          </label>
          <input
            type="text"
            value={form.siteName}
            onChange={(e) => setForm({ ...form, siteName: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Tagline
          </label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Contact Email
          </label>
          <input
            type="email"
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Instagram URL
          </label>
          <input
            type="url"
            value={form.instagram}
            onChange={(e) => setForm({ ...form, instagram: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
          />
        </div>

        <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-300 pt-1 cursor-pointer">
          <input
            type="checkbox"
            checked={form.maintenanceMode}
            onChange={(e) =>
              setForm({ ...form, maintenanceMode: e.target.checked })
            }
            className="rounded border-white/20 bg-[#091229] text-blue-600"
          />
          Enable Maintenance Mode
        </label>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}
