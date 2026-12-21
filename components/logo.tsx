export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${inverse ? "text-white" : "text-[#171717]"}`}>
      <span className="h-7 w-7 rounded-full border-[1.5px] border-current" aria-hidden="true" />
      <span className="text-xl font-semibold tracking-[0.18em]">STYLR</span>
    </div>
  );
}
