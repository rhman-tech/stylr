"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "./supabase/client";

export type Profile = {
  name: string;
  email: string;
  height: string;
  weight: string;
  complexion: string;
  genderPresentation: string;
  topSize: string;
  bottomSize: string;
  shoeSize: string;
  favouriteColours: string[];
  aesthetics: string[];
  fullBodyPhotoConsent: boolean;
  sideProfilePhotoConsent: boolean;
  onboardingComplete: boolean;
};

const defaultProfile: Profile = {
  name: "",
  email: "",
  height: "",
  weight: "",
  complexion: "",
  genderPresentation: "",
  topSize: "",
  bottomSize: "",
  shoeSize: "",
  favouriteColours: [],
  aesthetics: [],
  fullBodyPhotoConsent: false,
  sideProfilePhotoConsent: false,
  onboardingComplete: false,
};

type AuthContextType = {
  profile: Profile | null;
  loading: boolean;
  demoMode: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ error?: string }>;
  recover: (email: string) => Promise<{ error?: string }>;
  updateProfile: (profile: Partial<Profile>) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = useMemo(() => createClient(), []);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;
    async function restore() {
      if (supabase) {
        const { data } = await supabase.auth.getUser();
        if (mounted && data.user) {
          const { data: styleProfile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", data.user.id)
            .maybeSingle();
          setProfile({
            ...defaultProfile,
            name: styleProfile?.name ?? data.user.user_metadata?.name ?? "",
            email: data.user.email ?? "",
            height: styleProfile?.height ?? "",
            weight: styleProfile?.weight ?? "",
            complexion: styleProfile?.complexion ?? "",
            genderPresentation: styleProfile?.gender_presentation ?? "",
            topSize: styleProfile?.top_size ?? "",
            bottomSize: styleProfile?.bottom_size ?? "",
            shoeSize: styleProfile?.shoe_size ?? "",
            favouriteColours: styleProfile?.favourite_colours ?? [],
            aesthetics: styleProfile?.aesthetics ?? [],
            onboardingComplete: styleProfile?.onboarding_complete ?? false,
          });
        }
      } else {
        const saved = localStorage.getItem("stylr_profile");
        if (saved) setProfile(JSON.parse(saved));
      }
      if (mounted) setLoading(false);
    }
    restore();
    return () => { mounted = false; };
  }, [supabase]);

  async function signIn(email: string, _password: string) {
    if (supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password: _password });
      if (error) return { error: error.message };
      router.push("/onboarding");
      return {};
    }
    const saved = localStorage.getItem("stylr_profile");
    const existing = saved ? JSON.parse(saved) as Profile : null;
    const next = existing?.email === email ? existing : { ...defaultProfile, email };
    localStorage.setItem("stylr_profile", JSON.stringify(next));
    setProfile(next);
    router.push(next.onboardingComplete ? "/app" : "/onboarding");
    return {};
  }

  async function signUp(name: string, email: string, password: string) {
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name } } });
      if (error) return { error: error.message };
      if (data.user) {
        await supabase.from("profiles").upsert({ id: data.user.id, name, email });
      }
      router.push("/onboarding");
      return {};
    }
    const next = { ...defaultProfile, name, email };
    localStorage.setItem("stylr_profile", JSON.stringify(next));
    setProfile(next);
    router.push("/onboarding");
    return {};
  }

  async function recover(email: string) {
    if (supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/login`,
      });
      if (error) return { error: error.message };
    }
    return {};
  }

  async function updateProfile(update: Partial<Profile>) {
    const next = { ...(profile ?? defaultProfile), ...update };
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        await supabase.from("profiles").upsert({
          id: data.user.id,
          name: next.name,
          email: next.email,
          height: next.height,
          weight: next.weight,
          complexion: next.complexion,
          gender_presentation: next.genderPresentation,
          top_size: next.topSize,
          bottom_size: next.bottomSize,
          shoe_size: next.shoeSize,
          favourite_colours: next.favouriteColours,
          aesthetics: next.aesthetics,
          onboarding_complete: next.onboardingComplete,
          full_body_photo_consent: next.fullBodyPhotoConsent,
          side_profile_photo_consent: next.sideProfilePhotoConsent,
        });
      }
    } else {
      localStorage.setItem("stylr_profile", JSON.stringify(next));
    }
    setProfile(next);
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    localStorage.removeItem("stylr_profile");
    setProfile(null);
    router.push("/login");
  }

  return (
    <AuthContext.Provider value={{ profile, loading, demoMode: !supabase, signIn, signUp, recover, updateProfile, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
