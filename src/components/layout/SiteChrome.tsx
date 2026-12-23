"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return <main className="flex-1 w-full">{children}</main>;
  }

  return (
    <>
      {/* Global Blue + Orange Neon Streak Backdrop (Dark Mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden [html.light_&]:hidden"
      >
        <div className="absolute -top-32 right-[-10%] w-[620px] h-[220px] -rotate-12 rounded-full bg-gradient-to-r from-blue-600/35 via-cyan-400/20 to-orange-500/35 blur-3xl" />
        <div className="absolute top-[42%] left-[-12%] w-[520px] h-[180px] rotate-12 rounded-full bg-gradient-to-r from-blue-600/30 via-indigo-500/20 to-transparent blur-3xl" />
        <div className="absolute bottom-[-8%] right-[-8%] w-[580px] h-[200px] -rotate-12 rounded-full bg-gradient-to-r from-blue-500/25 via-amber-500/25 to-orange-600/35 blur-3xl" />
      </div>

      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
