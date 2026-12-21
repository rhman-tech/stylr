"use client";

import { Shirt } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export default function TryOnPage() {
  return <AppShell><div className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 md:px-10"><p className="mb-2 text-xs tracking-[0.18em] text-[#777]">VIRTUAL FITTING ROOM</p><h1 className="text-4xl font-medium tracking-[-0.04em]">Try On</h1><div className="mt-8 grid min-h-[420px] place-items-center rounded-2xl bg-white text-center"><div><Shirt className="mx-auto mb-5" size={28} strokeWidth={1.5} /><h2 className="text-xl font-medium">Virtual try-on is coming</h2><p className="mt-2 max-w-sm text-sm leading-6 text-[#777]">Pose and background generation will be available after a provider is connected in Phase 4.</p></div></div></div></AppShell>;
}
