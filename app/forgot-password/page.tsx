"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, LoaderCircle } from "lucide-react";
import { AuthShell } from "@/components/auth-shell";
import { useAuth } from "@/lib/auth";

export default function ForgotPasswordPage() {
  const { recover } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <AuthShell aside={<div className="pb-4 text-white"><p className="mb-5 text-xs tracking-[0.24em] text-white/55">ACCOUNT RECOVERY</p><h2 className="max-w-md text-5xl leading-[1.02] font-light tracking-[-0.04em]">Let&apos;s get you back to your wardrobe.</h2></div>}>
      {sent ? (
        <div className="text-center"><div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full bg-[#e8eadf]"><Check /></div><h1 className="text-4xl font-medium tracking-[-0.035em]">Check your email</h1><p className="mx-auto mt-4 max-w-sm leading-7 text-[#777]">If an account exists for {email}, password recovery instructions have been sent.</p><Link href="/login" className="mt-8 inline-flex h-13 items-center gap-2 rounded-xl bg-[#171717] px-6 text-sm text-white"><ArrowLeft size={17} /> Back to sign in</Link></div>
      ) : (
        <form onSubmit={async (e) => { e.preventDefault(); setLoading(true); await recover(email); setSent(true); setLoading(false); }} className="space-y-6"><div><p className="mb-3 text-xs tracking-[0.18em] text-[#777]">PASSWORD RECOVERY</p><h1 className="text-4xl font-medium tracking-[-0.035em]">Reset your password</h1><p className="mt-3 leading-7 text-[#777]">Enter the email linked to your Stylr account.</p></div><label className="block"><span className="mb-2 block text-sm text-[#555]">Email address</span><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-13 w-full rounded-xl border border-black/12 bg-white px-4 outline-none focus:border-black" placeholder="you@example.com" /></label><button disabled={loading} className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#171717] text-sm text-white disabled:opacity-60">{loading ? <LoaderCircle className="animate-spin" size={18} /> : "Send recovery link"}</button><Link href="/login" className="flex items-center justify-center gap-2 text-sm text-[#777]"><ArrowLeft size={16} /> Back to sign in</Link></form>
      )}
    </AuthShell>
  );
}
