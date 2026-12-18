"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, Plus, Trash2 } from "lucide-react";
import { AdminApiError, UserItem, UserRole, adminFetch } from "@/lib/adminApi";

export default function UsersAdminPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("editor");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const reload = async () => {
    const res = await adminFetch<{ success: true; data: UserItem[] }>(
      "/api/v1/admin/users"
    );
    setUsers(res.data);
  };

  useEffect(() => {
    adminFetch<{ success: true; data: UserItem[] }>("/api/v1/admin/users")
      .then((res) => setUsers(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await adminFetch("/api/v1/admin/users", {
        method: "POST",
        body: JSON.stringify({ name, email, password, role }),
      });
      setName("");
      setEmail("");
      setPassword("");
      await reload();
    } catch (err) {
      setError(err instanceof AdminApiError ? err.message : "Failed to add user.");
    } finally {
      setSaving(false);
    }
  };

  const handleRoleChange = async (id: string, newRole: UserRole) => {
    setError("");
    try {
      await adminFetch(`/api/v1/admin/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ role: newRole }),
      });
      await reload();
    } catch (err) {
      setError(err instanceof AdminApiError ? err.message : "Failed to update role.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Remove this user?")) return;
    setError("");
    try {
      await adminFetch(`/api/v1/admin/users/${id}`, { method: "DELETE" });
      await reload();
    } catch (err) {
      setError(err instanceof AdminApiError ? err.message : "Failed to delete user.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-white">
          Users &amp; Roles
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Create team accounts and manage access roles.
        </p>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
      >
        <div className="md:col-span-3">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div className="md:col-span-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div className="md:col-span-2">
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (6+)"
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
        <div className="md:col-span-2">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="w-full rounded-xl border border-white/10 bg-[#091229] px-3 py-2 text-sm text-white"
          >
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
            <option value="super_admin">Super Admin</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563eb] text-white text-xs font-bold hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add User
          </button>
        </div>
      </form>

      <div className="rounded-2xl bg-[#0d1836] border border-white/10 overflow-hidden shadow-lg">
        {loading ? (
          <div className="p-8 text-center text-xs text-slate-400">Loading users...</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-[#091229] text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Created</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-white/[0.03]">
                  <td className="py-3 px-4">
                    <p className="font-semibold text-white">{u.name}</p>
                    <p className="text-xs text-slate-400">{u.email}</p>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={u.role}
                      onChange={(e) =>
                        void handleRoleChange(u._id, e.target.value as UserRole)
                      }
                      className="rounded-lg border border-white/10 bg-[#091229] px-2.5 py-1 text-xs font-semibold text-white"
                    >
                      <option value="super_admin">Super Admin</option>
                      <option value="admin">Admin</option>
                      <option value="editor">Editor</option>
                    </select>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-400">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => void handleDelete(u._id)}
                      className="p-1.5 rounded-lg border border-white/10 text-slate-400 hover:text-rose-400 cursor-pointer"
                      aria-label="Delete user"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
