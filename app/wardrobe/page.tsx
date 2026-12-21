"use client";

import { Plus } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export default function WardrobePage() {
  return <AppShell><div className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 md:px-10"><header className="mb-8 flex items-end justify-between"><div><p className="mb-2 text-xs tracking-[0.18em] text-[#777]">DIGITAL CLOSET</p><h1 className="text-4xl font-medium tracking-[-0.04em]">My Wardrobe</h1></div><button className="flex h-11 items-center gap-2 rounded-xl bg-black px-4 text-sm text-white"><Plus size={16} /> Add items</button></header><div className="grid min-h-[420px] place-items-center rounded-2xl border border-dashed border-black/15 bg-white text-center"><div><div className="mx-auto mb-5 h-16 w-16 rounded-full border border-black/12" /><h2 className="text-xl font-medium">Your closet is ready</h2><p className="mt-2 max-w-sm text-sm leading-6 text-[#777]">Wardrobe uploads and AI categorisation will be added in Phase 2.</p></div></div></div></AppShell>;
}
