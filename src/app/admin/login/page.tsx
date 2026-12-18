"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
} from "lucide-react";
import {
  AdminApiError,
  AdminUser,
  adminFetch,
  getAdminToken,
  setAdminToken,
  setCachedAdminUser,
} from "@/lib/adminApi";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [infoMsg, setInfoMsg] = useState("");

  useEffect(() => {
    const token = getAdminToken();
    if (!token) return;

    adminFetch<{ success: true }>("/api/v1/auth/me")
      .then(() => {
        router.replace("/admin");
      })
      .catch(() => {
        // Stay on login page
      });
  }, [router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setInfoMsg("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Please enter both email address and password.");
      return;
    }

    setLoading(true);
    try {
      const res = await adminFetch<{
        success: true;
        data: { token: string; user: AdminUser };
      }>("/api/v1/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: trimmedEmail, password }),
      });

      setAdminToken(res.data.token);
      setCachedAdminUser(res.data.user);
      router.replace("/admin");
    } catch (err) {
      if (err instanceof AdminApiError) {
        setError(err.message);
      } else {
        setError("Unable to reach the backend server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-[#050b1c]">
      <div className="w-full max-w-5xl rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl border border-white/10 bg-white">
        {/* Left Branding Panel */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#071029] via-[#0a183d] to-[#08122b] text-white p-8 sm:p-10 flex flex-col items-center justify-between text-center relative overflow-hidden">
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blue-600/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center pt-2">
            <Link href="/" className="group flex flex-col items-center">
              <span className="relative w-20 h-20 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/70 shadow-[0_0_30px_rgba(245,158,11,0.35)] mb-4">
                <Image
                  src="/images/devsparks.jpg"
                  alt="DevSparks Logo"
                  fill
                  className="object-cover"
                />
              </span>
              <span className="font-heading font-bold text-3xl tracking-tight">
                Dev<span className="text-[#f59e0b]">Sparks</span>
              </span>
            </Link>
            <p className="text-xs text-slate-300 mt-1 tracking-wide">
              Code. Build. Create.
            </p>

            <h1 className="font-heading text-xl sm:text-2xl font-bold mt-7 leading-snug">
              Build Something Amazing
              <br />
              with <span className="text-[#f59e0b]">DevSparks</span>
            </h1>
          </div>

          <div className="relative z-10 w-full max-w-[270px] h-44 mt-6">
            <Image
              src="/images/laptop.png"
              alt="DevSparks Laptop"
              fill
              className="object-contain drop-shadow-[0_15px_35px_rgba(37,99,235,0.4)]"
            />
          </div>
        </div>

        {/* Right White Login Card */}
        <div className="lg:col-span-7 bg-white text-slate-900 p-7 sm:p-12 flex flex-col justify-between">
          <div className="max-w-md w-full mx-auto my-auto">
            <div className="text-center mb-7">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
                Admin Login
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Access your DevSparks dashboard
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {infoMsg && (
              <div className="mb-4 p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-xs">
                {infoMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-3.5 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                />
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-10 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-[#2563eb] focus:ring-blue-500"
                  />
                  <span>Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setInfoMsg(
                      "Contact your Super Admin or update ADMIN_PASSWORD in the backend .env to reset access."
                    )
                  }
                  className="font-semibold text-[#2563eb] hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#f59e0b] hover:opacity-95 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50 cursor-pointer"
              >
                <span>{loading ? "Signing in..." : "Login"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
              <span className="flex-1 h-px bg-slate-200" />
              <span>or</span>
              <span className="flex-1 h-px bg-slate-200" />
            </div>

            <button
              type="button"
              onClick={() =>
                setInfoMsg(
                  "Google OAuth is not configured yet — please sign in with your admin email and password."
                )
              }
              className="w-full inline-flex items-center justify-center gap-2.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-blue-500 via-red-500 to-amber-400 inline-block" />
              <span>Continue with Google</span>
            </button>
          </div>

          <p className="text-center text-[11px] text-slate-400 mt-8">
            &copy; 2026 DevSparks. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
