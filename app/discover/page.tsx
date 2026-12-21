"use client";

import { Compass } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export default function DiscoverPage() {
  return <AppShell><div className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 md:px-10"><p className="mb-2 text-xs tracking-[0.18em] text-[#777]">MARKETPLACE & COMMUNITY</p><h1 className="text-4xl font-medium tracking-[-0.04em]">Discover</h1><div className="mt-8 grid min-h-[420px] place-items-center rounded-2xl bg-white text-center"><div><Compass className="mx-auto mb-5" size={28} strokeWidth={1.5} /><h2 className="text-xl font-medium">Discovery is on its way</h2><p className="mt-2 max-w-sm text-sm leading-6 text-[#777]">Brand products and community inspiration will be added in Phases 5 and 6.</p></div></div></div></AppShell>;
}
