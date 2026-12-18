"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, Image as ImageIcon } from "lucide-react";
import { ProjectItem, adminFetch } from "@/lib/adminApi";

export default function MediaLibraryPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    adminFetch<{ success: true; data: ProjectItem[] }>("/api/v1/admin/projects")
      .then((res) => setProjects(res.data.filter((p) => Boolean(p.thumbnailUrl))));
  }, []);

  const copyUrl = async (id: string, url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          Media Library
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Quick access to project thumbnails and uploaded asset URLs.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center shadow-xs">
          <ImageIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">
            No media assets yet
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Add thumbnail URLs when creating projects to see them indexed here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div
              key={p._id}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.thumbnailUrl}
                alt={p.title}
                className="w-full h-40 object-cover bg-slate-100"
              />
              <div className="p-3.5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800 truncate">
                  {p.title}
                </span>
                <button
                  type="button"
                  onClick={() => void copyUrl(p._id, p.thumbnailUrl || "")}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                >
                  {copiedId === p._id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy URL
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
