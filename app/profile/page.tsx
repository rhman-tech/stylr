"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useAuth, type Profile } from "@/lib/auth";

function ProfileForm({ profile }: { profile: Profile }) {
  const { updateProfile, signOut } = useAuth();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [height, setHeight] = useState(profile.height);
  const [weight, setWeight] = useState(profile.weight);

  async function save() {
    await updateProfile({ name, email, height, weight });
  }

  return (
    <div className="space-y-6 rounded-2xl bg-white p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label><span className="mb-2 block text-sm text-[#555]">Name</span><input value={name} onChange={(e) => setName(e.target.value)} className="h-12 w-full rounded-xl border border-black/12 px-4 outline-none focus:border-black" /></label>
        <label><span className="mb-2 block text-sm text-[#555]">Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 w-full rounded-xl border border-black/12 px-4 outline-none focus:border-black" /></label>
        <label><span className="mb-2 block text-sm text-[#555]">Height</span><input value={height} onChange={(e) => setHeight(e.target.value)} className="h-12 w-full rounded-xl border border-black/12 px-4 outline-none focus:border-black" /></label>
        <label><span className="mb-2 block text-sm text-[#555]">Weight</span><input value={weight} onChange={(e) => setWeight(e.target.value)} className="h-12 w-full rounded-xl border border-black/12 px-4 outline-none focus:border-black" /></label>
      </div>
      <div className="flex items-center justify-between border-t border-black/8 pt-6">
        <button onClick={signOut} className="flex h-11 items-center gap-2 rounded-xl border border-black/12 px-4 text-sm"><LogOut size={16} /> Sign out</button>
        <button onClick={save} className="h-11 rounded-xl bg-black px-5 text-sm text-white">Save changes</button>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const { profile, loading } = useAuth();

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl px-5 py-8 sm:px-8 md:px-10">
        <p className="mb-2 text-xs tracking-[0.18em] text-[#777]">PERSONAL SETTINGS</p><h1 className="mb-8 text-4xl font-medium tracking-[-0.04em]">Profile</h1>
        {loading ? <p className="text-[#777]">Loading profile…</p> : profile ? <ProfileForm key={profile.email} profile={profile} /> : <p className="text-[#777]">No profile found. Sign in to continue.</p>}
      </div>
    </AppShell>
  );
}
