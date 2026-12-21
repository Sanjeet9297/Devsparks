"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Code2,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  Rocket,
  ShieldCheck,
  User,
  Zap,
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
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-[#040a1a] relative overflow-hidden">
      {/* Outer Blue & Orange Ambient Streaks */}
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-blue-600/25 blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-16 w-[420px] h-[420px] rounded-full bg-orange-500/20 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 -right-24 w-[420px] h-[420px] rounded-full bg-orange-500/25 blur-[120px] pointer-events-none" />

      {/* Main Split Card */}
      <div className="relative z-10 w-full max-w-[980px] rounded-[26px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_25px_80px_rgba(0,0,0,0.65)] border border-white/15 bg-white">
        {/* Left Branding Panel */}
        <div className="lg:col-span-6 bg-gradient-to-br from-[#07153d] via-[#0a1d54] to-[#06102d] text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle dot matrix */}
          <div
            className="hidden sm:grid grid-cols-4 gap-2.5 absolute left-4 top-32 opacity-25 pointer-events-none"
            aria-hidden="true"
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="w-1 h-1 rounded-full bg-blue-300" />
            ))}
          </div>

          <div className="absolute -bottom-16 right-0 w-72 h-72 rounded-full bg-orange-500/25 blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />

          {/* Top Logo + Copy */}
          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <span className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/80 shadow-[0_0_24px_rgba(245,158,11,0.35)] shrink-0">
                <Image
                  src="/images/devsparks.jpg"
                  alt="DevSparks Logo"
                  fill
                  className="object-cover"
                />
              </span>
              <div>
                <span className="font-heading font-bold text-2xl sm:text-3xl tracking-tight block leading-none">
                  Dev<span className="text-[#f59e0b]">Sparks</span>
                </span>
                <span className="text-[11px] text-slate-300/90 tracking-wide block mt-1">
                  &mdash; Code. Build. Create. &mdash;
                </span>
              </div>
            </Link>

            <h1 className="font-heading text-2xl sm:text-[28px] font-bold mt-7 leading-[1.2] tracking-tight">
              Build Something Amazing
              <br />
              with <span className="text-[#f59e0b]">DevSparks</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300/90 mt-2.5 leading-relaxed max-w-sm">
              Innovative solutions, powerful tools and endless possibilities for
              developers.
            </p>

            {/* 3 Feature Highlights */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-slate-100">
                <span className="w-7 h-7 rounded-full bg-blue-500/25 border border-blue-400/40 flex items-center justify-center text-blue-300 shrink-0">
                  <Zap className="w-3.5 h-3.5" />
                </span>
                <span>Modern Technologies</span>
              </div>

              <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-slate-100">
                <span className="w-7 h-7 rounded-full bg-blue-500/25 border border-blue-400/40 flex items-center justify-center text-blue-300 shrink-0">
                  <Rocket className="w-3.5 h-3.5" />
                </span>
                <span>Fast &amp; Secure</span>
              </div>

              <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-slate-100">
                <span className="w-7 h-7 rounded-full bg-blue-500/25 border border-blue-400/40 flex items-center justify-center text-blue-300 shrink-0">
                  <Code2 className="w-3.5 h-3.5" />
                </span>
                <span>Developer Friendly</span>
              </div>
            </div>
          </div>

          {/* Laptop Visual + Copyright */}
          <div className="relative z-10 mt-6 flex items-end justify-between gap-4">
            <p className="text-[11px] text-slate-300/80 pb-1">
              &copy; 2026 DevSparks. All rights reserved.
            </p>

            <div className="relative w-44 h-32 sm:w-52 sm:h-36 shrink-0 -mb-2 -mr-2">
              <Image
                src="/images/laptop.png"
                alt="DevSparks Laptop"
                fill
                className="object-contain drop-shadow-[0_10px_28px_rgba(37,99,235,0.5)]"
              />
            </div>
          </div>
        </div>

        {/* Right White Login Panel */}
        <div className="lg:col-span-6 bg-gradient-to-br from-[#f8faff] via-white to-[#eef3fd] text-slate-900 p-7 sm:p-10 flex flex-col justify-center relative">
          <div className="max-w-sm w-full mx-auto">
            {/* Avatar + Title */}
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-200/80 flex items-center justify-center mx-auto mb-3 text-slate-800 shadow-xs">
                <User className="w-6 h-6" />
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
                Admin <span className="text-[#2563eb]">Login</span>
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

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-slate-200/90 bg-[#edf2fa] pl-10 pr-3.5 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                />
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200/90 bg-[#edf2fa] pl-10 pr-10 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer p-1"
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
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#2563eb] to-[#f97316] hover:opacity-95 text-white font-semibold text-sm shadow-lg shadow-blue-600/25 transition-all disabled:opacity-50 cursor-pointer mt-1"
              >
                <LogIn className="w-4 h-4" />
                <span>{loading ? "Signing in..." : "Login"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-[11px] font-semibold text-slate-400">
              <span className="flex-1 h-px bg-slate-200" />
              <span>OR</span>
              <span className="flex-1 h-px bg-slate-200" />
            </div>

            <div className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 bg-white/90 text-slate-700 font-semibold text-xs shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-slate-700" />
              <span>Secure &amp; Protected Access</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
