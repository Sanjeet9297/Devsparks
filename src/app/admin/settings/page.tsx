"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, ImagePlus, Plus, Save, Trash2 } from "lucide-react";
import { SiteSettingsItem, adminFetch } from "@/lib/adminApi";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

type TabId = "hero" | "about" | "faqs" | "contact";

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxWidth = 900;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas not supported"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = () => reject(new Error("Invalid image"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export default function SettingsAdminPage() {
  const [tab, setTab] = useState<TabId>("hero");
  const [form, setForm] = useState<SiteSettingsItem>(DEFAULT_SITE_CONTENT);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  useEffect(() => {
    adminFetch<{ success: true; data: SiteSettingsItem }>(
      "/api/v1/admin/settings"
    ).then((res) => {
      setForm({
        ...DEFAULT_SITE_CONTENT,
        ...res.data,
        stats:
          res.data.stats && res.data.stats.length > 0
            ? res.data.stats
            : DEFAULT_SITE_CONTENT.stats,
        faqs:
          res.data.faqs && res.data.faqs.length > 0
            ? res.data.faqs
            : DEFAULT_SITE_CONTENT.faqs,
      });
    });
  }, []);

  const handleImageUpload = async (
    field: "heroImageUrl" | "aboutImageUrl",
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await compressImage(file);
    setForm((prev) => ({ ...prev, [field]: dataUrl }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    try {
      await adminFetch("/api/v1/admin/settings", {
        method: "PATCH",
        body: JSON.stringify(form),
      });
      try {
        localStorage.removeItem("devsparks_site_content_v1");
      } catch {
        // Ignore storage errors
      }
      setSavedMsg("Website content & settings saved! Live site updated.");
    } finally {
      setSaving(false);
    }
  };

  const updateStat = (idx: number, key: "value" | "label", val: string) => {
    const next = [...(form.stats || [])];
    next[idx] = { ...next[idx], [key]: val };
    setForm({ ...form, stats: next });
  };

  const updateFaq = (idx: number, key: "question" | "answer", val: string) => {
    const next = [...(form.faqs || [])];
    next[idx] = { ...next[idx], [key]: val };
    setForm({ ...form, faqs: next });
  };

  const addFaq = () => {
    setForm({
      ...form,
      faqs: [...(form.faqs || []), { question: "", answer: "" }],
    });
  };

  const removeFaq = (idx: number) => {
    setForm({
      ...form,
      faqs: (form.faqs || []).filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">
          Website Content &amp; Settings (CMS)
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Update homepage hero, images, stats, about story, FAQs, and contact details directly from here.
        </p>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "hero", label: "Home & Stats" },
            { id: "about", label: "About & Story" },
            { id: "faqs", label: "FAQs" },
            { id: "contact", label: "Contact & Social" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              tab === item.id
                ? "bg-[#2563eb] text-white"
                : "bg-[#0d1836] border border-white/10 text-slate-300 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl bg-[#0d1836] border border-white/10 p-6 shadow-lg space-y-5"
      >
        {savedMsg && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{savedMsg}</span>
          </div>
        )}

        {tab === "hero" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Hero Title
                </label>
                <input
                  type="text"
                  value={form.heroTitle || ""}
                  onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Hero Highlight (Orange)
                </label>
                <input
                  type="text"
                  value={form.heroHighlight || ""}
                  onChange={(e) =>
                    setForm({ ...form, heroHighlight: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Hero Subtitle
              </label>
              <textarea
                rows={2}
                value={form.heroSubtitle || ""}
                onChange={(e) =>
                  setForm({ ...form, heroSubtitle: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Primary Button Text
                </label>
                <input
                  type="text"
                  value={form.heroPrimaryCta || ""}
                  onChange={(e) =>
                    setForm({ ...form, heroPrimaryCta: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Secondary Button Text
                </label>
                <input
                  type="text"
                  value={form.heroSecondaryCta || ""}
                  onChange={(e) =>
                    setForm({ ...form, heroSecondaryCta: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Hero Image URL or Upload
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={
                    form.heroImageUrl?.startsWith("data:")
                      ? "Uploaded image selected ✓"
                      : form.heroImageUrl || ""
                  }
                  onChange={(e) =>
                    setForm({ ...form, heroImageUrl: e.target.value })
                  }
                  className="flex-1 rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#142249] border border-white/15 text-xs font-semibold text-white cursor-pointer hover:bg-blue-600/30">
                  <ImagePlus className="w-4 h-4" />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleImageUpload("heroImageUrl", e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10">
              <p className="text-xs font-bold text-slate-300 mb-3">
                Homepage 4 Highlight Stats
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(form.stats || []).slice(0, 4).map((stat, idx) => (
                  <div
                    key={idx}
                    className="flex gap-2 rounded-xl bg-[#091229] p-2.5 border border-white/10"
                  >
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => updateStat(idx, "value", e.target.value)}
                      placeholder="100%"
                      className="w-24 rounded-lg border border-white/10 bg-[#0d1836] px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => updateStat(idx, "label", e.target.value)}
                      placeholder="Client Satisfaction"
                      className="flex-1 rounded-lg border border-white/10 bg-[#0d1836] px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "about" && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                About Heading
              </label>
              <input
                type="text"
                value={form.aboutTitle || ""}
                onChange={(e) => setForm({ ...form, aboutTitle: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                About Subtitle
              </label>
              <input
                type="text"
                value={form.aboutSubtitle || ""}
                onChange={(e) =>
                  setForm({ ...form, aboutSubtitle: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Our Story
              </label>
              <textarea
                rows={4}
                value={form.aboutStory || ""}
                onChange={(e) => setForm({ ...form, aboutStory: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                About Photo / Team Image URL or Upload
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={
                    form.aboutImageUrl?.startsWith("data:")
                      ? "Uploaded image selected ✓"
                      : form.aboutImageUrl || ""
                  }
                  onChange={(e) =>
                    setForm({ ...form, aboutImageUrl: e.target.value })
                  }
                  className="flex-1 rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#142249] border border-white/15 text-xs font-semibold text-white cursor-pointer hover:bg-blue-600/30">
                  <ImagePlus className="w-4 h-4" />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void handleImageUpload("aboutImageUrl", e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Our Mission
                </label>
                <textarea
                  rows={3}
                  value={form.missionText || ""}
                  onChange={(e) =>
                    setForm({ ...form, missionText: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Our Vision
                </label>
                <textarea
                  rows={3}
                  value={form.visionText || ""}
                  onChange={(e) =>
                    setForm({ ...form, visionText: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>
          </div>
        )}

        {tab === "faqs" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-300">
                Frequently Asked Questions
              </p>
              <button
                type="button"
                onClick={addFaq}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#142249] border border-white/15 text-xs font-semibold text-white cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add FAQ
              </button>
            </div>
            <div className="space-y-3">
              {(form.faqs || []).map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#091229] border border-white/10 p-3.5 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) =>
                        updateFaq(idx, "question", e.target.value)
                      }
                      placeholder="Question..."
                      className="flex-1 rounded-lg border border-white/10 bg-[#0d1836] px-3 py-2 text-xs sm:text-sm text-white"
                    />
                    <button
                      type="button"
                      onClick={() => removeFaq(idx)}
                      className="p-2 text-slate-400 hover:text-rose-400 cursor-pointer"
                      aria-label="Remove FAQ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                    placeholder="Answer..."
                    className="w-full rounded-lg border border-white/10 bg-[#0d1836] px-3 py-2 text-xs sm:text-sm text-white"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "contact" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Site Name
                </label>
                <input
                  type="text"
                  value={form.siteName}
                  onChange={(e) => setForm({ ...form, siteName: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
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
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={form.contactEmail}
                  onChange={(e) =>
                    setForm({ ...form, contactEmail: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Phone (Optional)
                </label>
                <input
                  type="text"
                  value={form.contactPhone || ""}
                  onChange={(e) =>
                    setForm({ ...form, contactPhone: e.target.value })
                  }
                  placeholder="+91 ..."
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Location
              </label>
              <input
                type="text"
                value={form.contactLocation || ""}
                onChange={(e) =>
                  setForm({ ...form, contactLocation: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={form.instagram}
                  onChange={(e) =>
                    setForm({ ...form, instagram: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={form.linkedinUrl || ""}
                  onChange={(e) =>
                    setForm({ ...form, linkedinUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  GitHub URL
                </label>
                <input
                  type="url"
                  value={form.githubUrl || ""}
                  onChange={(e) =>
                    setForm({ ...form, githubUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#091229] px-3.5 py-2.5 text-sm text-white"
                />
              </div>
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-white/10 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save All Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
