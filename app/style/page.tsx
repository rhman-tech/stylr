"use client";

import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export default function StylePage() {
  return <AppShell><div className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 md:px-10"><p className="mb-2 text-xs tracking-[0.18em] text-[#777]">PERSONAL STYLING</p><h1 className="text-4xl font-medium tracking-[-0.04em]">Style</h1><div className="mt-8 grid min-h-[420px] place-items-center rounded-2xl bg-white text-center"><div><Sparkles className="mx-auto mb-5" size={28} strokeWidth={1.5} /><h2 className="text-xl font-medium">The styling engine is next</h2><p className="mt-2 max-w-sm text-sm leading-6 text-[#777]">Aesthetic, occasion and weather controls will be added in Phase 3.</p></div></div></div></AppShell>;
}
