"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ShieldCheck, Upload } from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/lib/auth";

const colours = ["Black", "White", "Beige", "Navy", "Grey", "Brown", "Red", "Blue", "Green", "Pink"];
const aesthetics = ["Minimalist", "Old Money", "Streetwear", "Smart Casual", "Quiet Luxury", "Vintage", "Y2K", "Techwear", "Formal", "Casual"];

export default function OnboardingPage() {
  const { profile, loading, updateProfile } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [height, setHeight] = useState(profile?.height ?? "");
  const [weight, setWeight] = useState(profile?.weight ?? "");
  const [complexion, setComplexion] = useState(profile?.complexion ?? "");
  const [gender, setGender] = useState(profile?.genderPresentation ?? "");
  const [topSize, setTopSize] = useState(profile?.topSize ?? "");
  const [bottomSize, setBottomSize] = useState(profile?.bottomSize ?? "");
  const [shoeSize, setShoeSize] = useState(profile?.shoeSize ?? "");
  const [selectedColours, setSelectedColours] = useState<string[]>(profile?.favouriteColours ?? []);
  const [selectedAesthetics, setSelectedAesthetics] = useState<string[]>(profile?.aesthetics ?? []);
  const [fullConsent, setFullConsent] = useState(false);
  const [sideConsent, setSideConsent] = useState(false);

  useEffect(() => {
    if (!loading && !profile) router.replace("/signup");
  }, [loading, profile, router]);

  async function finish() {
    await updateProfile({
      height, weight, complexion, genderPresentation: gender,
      topSize, bottomSize, shoeSize,
      favouriteColours: selectedColours, aesthetics: selectedAesthetics,
      fullBodyPhotoConsent: fullConsent, sideProfilePhotoConsent: sideConsent,
      onboardingComplete: true,
    });
    router.push("/app");
  }

  const steps = [
    (
      <div key="basics" className="space-y-7">
        <div><p className="mb-3 text-xs tracking-[0.18em] text-[#777]">01 / THE BASICS</p><h1 className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl">Build your style profile</h1><p className="mt-4 max-w-xl leading-7 text-[#777]">This helps Stylr understand fit and proportions. You can edit everything later.</p></div>
        <div className="grid grid-cols-2 gap-4"><label><span className="mb-2 block text-sm text-[#555]">Height</span><input value={height} onChange={(e) => setHeight(e.target.value)} className="h-13 w-full rounded-xl border border-black/12 bg-white px-4 outline-none focus:border-black" placeholder="e.g. 172 cm" /></label><label><span className="mb-2 block text-sm text-[#555]">Weight</span><input value={weight} onChange={(e) => setWeight(e.target.value)} className="h-13 w-full rounded-xl border border-black/12 bg-white px-4 outline-none focus:border-black" placeholder="e.g. 68 kg" /></label></div>
        <label className="block"><span className="mb-2 block text-sm text-[#555]">Skin complexion</span><select value={complexion} onChange={(e) => setComplexion(e.target.value)} className="h-13 w-full rounded-xl border border-black/12 bg-white px-4 outline-none focus:border-black"><option value="">Prefer not to say</option><option>Very fair</option><option>Fair</option><option>Medium</option><option>Olive</option><option>Tan</option><option>Deep</option></select></label>
        <label className="block"><span className="mb-2 block text-sm text-[#555]">Preferred gender presentation</span><select value={gender} onChange={(e) => setGender(e.target.value)} className="h-13 w-full rounded-xl border border-black/12 bg-white px-4 outline-none focus:border-black"><option value="">Select an option</option><option>Masculine</option><option>Feminine</option><option>Androgynous</option><option>Non-binary</option><option>Prefer not to say</option></select></label>
        <div className="grid grid-cols-3 gap-3"><label><span className="mb-2 block text-sm text-[#555]">Top</span><input value={topSize} onChange={(e) => setTopSize(e.target.value)} className="h-12 w-full rounded-xl border border-black/12 px-3 outline-none focus:border-black" placeholder="Size" /></label><label><span className="mb-2 block text-sm text-[#555]">Bottom</span><input value={bottomSize} onChange={(e) => setBottomSize(e.target.value)} className="h-12 w-full rounded-xl border border-black/12 px-3 outline-none focus:border-black" placeholder="Size" /></label><label><span className="mb-2 block text-sm text-[#555]">Shoes</span><input value={shoeSize} onChange={(e) => setShoeSize(e.target.value)} className="h-12 w-full rounded-xl border border-black/12 px-3 outline-none focus:border-black" placeholder="Size" /></label></div>
      </div>
    ),
    (
      <div key="taste" className="space-y-7"><div><p className="mb-3 text-xs tracking-[0.18em] text-[#777]">02 / YOUR TASTE</p><h1 className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl">Choose what moves you</h1><p className="mt-4 max-w-xl leading-7 text-[#777]">Select as many as you like. These preferences shape your recommendations.</p></div><div><p className="mb-3 text-sm font-medium">Favourite colours</p><div className="flex flex-wrap gap-2">{colours.map((colour) => <button key={colour} type="button" onClick={() => setSelectedColours((current) => current.includes(colour) ? current.filter((item) => item !== colour) : [...current, colour])} className={`rounded-full border px-4 py-2.5 text-sm transition ${selectedColours.includes(colour) ? "border-black bg-black text-white" : "border-black/12 bg-white hover:border-black"}`}>{colour}</button>)}</div></div><div><p className="mb-3 text-sm font-medium">Aesthetics</p><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{aesthetics.map((item) => <button key={item} type="button" onClick={() => setSelectedAesthetics((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])} className={`rounded-xl border px-3 py-4 text-sm transition ${selectedAesthetics.includes(item) ? "border-black bg-[#171717] text-white" : "border-black/12 bg-white hover:border-black"}`}>{item}</button>)}</div></div></div>
    ),
    (
      <div key="photos" className="space-y-7"><div><p className="mb-3 text-xs tracking-[0.18em] text-[#777]">03 / OPTIONAL PHOTOS</p><h1 className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl">Personalise try-on</h1><p className="mt-4 max-w-xl leading-7 text-[#777]">Full-body and side-profile photos are used only to improve fit and virtual try-on results. You can skip both and add them later.</p></div><div className="grid gap-4 sm:grid-cols-2">{["Full-body photograph", "Side-profile photograph"].map((label) => <label key={label} className="cursor-pointer"><span className="mb-2 block text-sm font-medium">{label}</span><input type="file" accept="image/*" className="hidden" /><span className="flex h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-black/20 bg-white text-[#777] transition hover:border-black"><Upload size={24} strokeWidth={1.5} /><span className="mt-3 text-sm">Choose photo</span></span></label>)}</div><div className="space-y-3 rounded-2xl bg-[#ebe9df] p-5"><div className="flex gap-3"><ShieldCheck size={20} className="shrink-0" /><p className="text-sm leading-6">Your photos remain private and are processed only with your consent. They are never used for public posts.</p></div><label className="flex gap-3 text-sm"><input type="checkbox" checked={fullConsent} onChange={(e) => setFullConsent(e.target.checked)} className="mt-0.5 accent-black" /> I consent to processing a full-body photograph.</label><label className="flex gap-3 text-sm"><input type="checkbox" checked={sideConsent} onChange={(e) => setSideConsent(e.target.checked)} className="mt-0.5 accent-black" /> I consent to processing a side-profile photograph.</label></div></div>
    ),
  ];

  return (
    <main className="min-h-dvh bg-[#f7f7f4]">
      <header className="flex items-center justify-between border-b border-black/8 px-6 py-5 sm:px-10"><Logo /><button onClick={finish} className="text-sm text-[#777] underline underline-offset-4">Skip for now</button></header>
      <div className="mx-auto max-w-4xl px-6 py-10 sm:px-10 sm:py-14"><div className="mb-10 flex gap-2">{[0, 1, 2].map((index) => <span key={index} className={`h-1 flex-1 rounded-full ${index <= step ? "bg-black" : "bg-black/10"}`} />)}</div>{steps[step]}<div className="mt-10 flex justify-between"><button disabled={step === 0} onClick={() => setStep((value) => value - 1)} className="flex h-12 items-center gap-2 rounded-xl px-4 text-sm disabled:opacity-30"><ArrowLeft size={17} /> Back</button>{step < 2 ? <button onClick={() => setStep((value) => value + 1)} className="flex h-12 items-center gap-2 rounded-xl bg-[#171717] px-5 text-sm text-white">Continue <ArrowRight size={17} /></button> : <button onClick={finish} className="flex h-12 items-center gap-2 rounded-xl bg-[#171717] px-5 text-sm text-white"><Check size={17} /> Complete profile</button>}</div></div>
    </main>
  );
}
