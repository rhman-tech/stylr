import type { ReactNode } from "react";
import { Logo } from "./logo";

export function AuthShell({ children, aside }: { children: ReactNode; aside: ReactNode }) {
  return (
    <main className="min-h-dvh bg-[#f7f7f4] lg:grid lg:grid-cols-[1.04fr_.96fr]">
      <section className="relative hidden min-h-dvh overflow-hidden bg-[#1a1a18] lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Logo inverse />
        {aside}
      </section>
      <section className="flex min-h-dvh flex-col px-6 py-7 sm:px-10 lg:px-[11%]">
        <div className="lg:hidden"><Logo /></div>
        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-[430px]">{children}</div>
        </div>
      </section>
    </main>
  );
}
