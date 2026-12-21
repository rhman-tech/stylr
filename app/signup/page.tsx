"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { AuthShell } from "@/components/auth-shell";
import { useAuth } from "@/lib/auth";

export default function SignUpPage() {
  const { signUp, demoMode } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await signUp(name, email, password);
    if (result.error) setError(result.error);
    setLoading(false);
  }

  return (
    <AuthShell aside={<div className="pb-4 text-white"><p className="mb-5 text-xs tracking-[0.24em] text-white/55">YOUR WARDROBE, REIMAGINED</p><h2 className="max-w-md text-5xl leading-[1.02] font-light tracking-[-0.04em]">A style companion that learns with you.</h2></div>}>
      <form onSubmit={submit} className="space-y-5">
        <div><p className="mb-3 text-xs tracking-[0.18em] text-[#777]">CREATE YOUR EDIT</p><h1 className="text-4xl font-medium tracking-[-0.035em]">Join Stylr</h1></div>
        {demoMode && <div className="rounded-xl bg-[#ebe9df] px-4 py-3 text-sm text-[#68665e]">Demo mode: account details are saved on this device.</div>}
        {error && <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        <label className="block"><span className="mb-2 block text-sm text-[#555]">Name</span><input required value={name} onChange={(e) => setName(e.target.value)} className="h-13 w-full rounded-xl border border-black/12 bg-white px-4 outline-none focus:border-black" placeholder="Your name" /></label>
        <label className="block"><span className="mb-2 block text-sm text-[#555]">Email address</span><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-13 w-full rounded-xl border border-black/12 bg-white px-4 outline-none focus:border-black" placeholder="you@example.com" /></label>
        <label className="block"><span className="mb-2 block text-sm text-[#555]">Password</span><input required type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="h-13 w-full rounded-xl border border-black/12 bg-white px-4 outline-none focus:border-black" placeholder="At least 6 characters" /></label>
        <label className="flex gap-3 text-sm leading-5 text-[#666]"><input required type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-black" /> I agree to the Terms and Privacy Policy.</label>
        <button disabled={loading} className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#171717] text-sm font-medium text-white hover:bg-black disabled:opacity-60">{loading ? <LoaderCircle className="animate-spin" size={18} /> : <>Create account <ArrowRight size={17} /></>}</button>
        <p className="text-center text-sm text-[#777]">Already a member? <Link href="/login" className="font-medium text-black underline underline-offset-4">Sign in</Link></p>
      </form>
    </AuthShell>
  );
}
