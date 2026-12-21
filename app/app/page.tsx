"use client";

import Link from "next/link";
import { ArrowRight, Plus, Sparkles } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useAuth } from "@/lib/auth";

export default function AppHome() {
  const { profile, demoMode } = useAuth();
  const firstName = profile?.name?.split(" ")[0] || "there";

  return (
    <AppShell>
      <div className="mx-auto max-w-[1180px] px-5 py-7 sm:px-8 md:px-10 md:py-10">
        {demoMode && <div className="mb-5 rounded-xl border border-black/8 bg-[#ebe9df] px-4 py-3 text-sm text-[#68665e]">Demo mode — Supabase credentials are not configured.</div>}
        <header className="mb-8 flex items-end justify-between"><div><p className="mb-2 text-xs tracking-[0.18em] text-[#777]">YOUR MORNING EDIT</p><h1 className="text-3xl font-medium tracking-[-0.04em] sm:text-5xl">Good morning, {firstName}.</h1></div><Link href="/style" className="hidden h-11 items-center gap-2 rounded-xl bg-black px-4 text-sm text-white sm:flex"><Sparkles size={16} /> Style me</Link></header>
        <section className="mb-10 grid overflow-hidden rounded-[24px] bg-[#ded9ce] lg:grid-cols-[1.25fr_.75fr]">
          <div className="flex min-h-[260px] flex-col justify-between p-7 sm:p-10"><div><p className="text-xs tracking-[0.18em] text-black/55">READY FOR TODAY</p><h2 className="mt-3 max-w-md text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">A refined edit, built around the pieces you already own.</h2></div><Link href="/style" className="mt-8 flex h-12 w-fit items-center gap-2 rounded-xl bg-black px-5 text-sm text-white">Create an outfit <ArrowRight size={17} /></Link></div>
          <div className="relative min-h-[220px] overflow-hidden bg-[#b6af9f]"><div className="absolute inset-8 rounded-t-full border border-white/40" /><div className="absolute bottom-0 left-1/2 h-[190px] w-[150px] -translate-x-1/2 rounded-t-full bg-[#292925]" /><div className="absolute bottom-[58px] left-1/2 h-[72px] w-[92px] -translate-x-1/2 rotate-[-8deg] rounded-t-xl bg-[#e9e5dc]" /></div>
        </section>
        <section><div className="mb-5 flex items-end justify-between"><div><p className="text-xs tracking-[0.16em] text-[#777]">FROM YOUR WARDROBE</p><h2 className="mt-2 text-2xl font-medium tracking-[-0.03em]">Start with what you have</h2></div><Link href="/wardrobe" className="text-sm underline underline-offset-4">View wardrobe</Link></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{["Tops", "Trousers", "Outerwear", "Shoes"].map((category, index) => <Link key={category} href="/wardrobe" className="group min-h-[180px] rounded-2xl bg-white p-5 shadow-[0_1px_0_rgba(0,0,0,.04)]"><div className={`mb-6 h-24 rounded-xl ${["bg-[#dcd8cf]", "bg-[#c9c2b5]", "bg-[#a9a79f]", "bg-[#e4e1da]"][index]}`} /><div className="flex items-center justify-between"><span className="text-sm">{category}</span><Plus size={16} className="transition group-hover:rotate-90" /></div></Link>)}</div></section>
      </div>
    </AppShell>
  );
}
