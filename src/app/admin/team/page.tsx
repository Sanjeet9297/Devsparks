"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Shield } from "lucide-react";
import { UserItem, adminFetch, getInitials } from "@/lib/adminApi";

export default function TeamPage() {
  const [members, setMembers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminFetch<{ success: true; data: UserItem[] }>("/api/v1/admin/users")
      .then((res) => setMembers(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-bold text-white">
            Team Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Active studio team members and administrators.
          </p>
        </div>

        <Link
          href="/admin/users"
          className="px-4 py-2 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700"
        >
          Manage Users &amp; Roles
        </Link>
      </div>

      {loading ? (
        <p className="text-xs text-slate-400">Loading team...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map((m) => (
            <div
              key={m._id}
              className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563eb] to-[#f59e0b] text-white font-bold flex items-center justify-center shrink-0">
                {getInitials(m.name)}
              </span>
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-base text-white truncate">
                  {m.name}
                </h3>
                <p className="text-xs text-slate-400 flex items-center gap-1 truncate">
                  <Mail className="w-3 h-3" />
                  {m.email}
                </p>
                <span className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-500/20 text-blue-300 border border-blue-400/30">
                  <Shield className="w-3 h-3" />
                  {m.role.replace("_", " ")}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
