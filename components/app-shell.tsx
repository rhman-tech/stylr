"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Grid2X2, Home, Shirt, Sparkles, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { Logo } from "./logo";

const links = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/wardrobe", label: "Wardrobe", icon: Grid2X2 },
  { href: "/style", label: "Style", icon: Sparkles },
  { href: "/try-on", label: "Try On", icon: Shirt },
  { href: "/discover", label: "Discover", icon: Compass },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-dvh bg-[#f5f5f1]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[230px] flex-col border-r border-black/8 bg-[#fbfbf8] px-6 py-8 md:flex">
        <Logo />
        <nav className="mt-12 space-y-1">
          {links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] transition ${pathname === href ? "bg-[#171717] text-white" : "text-[#666] hover:bg-black/4 hover:text-black"}`}>
              <Icon size={18} strokeWidth={1.7} />
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/profile" className={`mt-auto flex items-center gap-3 rounded-xl px-3 py-3 text-[14px] ${pathname === "/profile" ? "bg-[#171717] text-white" : "text-[#666] hover:bg-black/4"}`}>
          <UserRound size={18} strokeWidth={1.7} /> Profile
        </Link>
      </aside>
      <main className="pb-[82px] md:ml-[230px] md:pb-0">{children}</main>
      <nav className="fixed inset-x-0 bottom-0 z-40 flex h-[72px] items-start justify-around border-t border-black/8 bg-[#fbfbf8]/95 px-2 pt-2 backdrop-blur-md md:hidden">
        {links.slice(0, 5).map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={`flex min-w-[58px] flex-col items-center gap-1 text-[10px] ${pathname === href ? "text-black" : "text-[#999]"}`}>
            <span className={`grid h-8 w-11 place-items-center rounded-full ${pathname === href ? "bg-black text-white" : ""}`}><Icon size={17} strokeWidth={1.8} /></span>
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
