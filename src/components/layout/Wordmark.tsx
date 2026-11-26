import Link from "next/link";

export function Wordmark({ locale, compact = false }: { locale: string; compact?: boolean }) {
  return (
    <Link href={`/${locale}`} className="group flex min-w-0 items-center gap-2 sm:gap-3" aria-label="Red Theory — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/redtheory-mark-sm.webp" alt="" aria-hidden width={36} height={44} className="h-11 w-9 object-contain drop-shadow-[0_0_10px_rgba(199,55,75,0.3)] transition-transform duration-700 ease-editorial group-hover:scale-110" />
      {!compact && (
        <span className="flex flex-col leading-none" dir="ltr">
          <span className="whitespace-nowrap font-display text-[1rem] font-normal uppercase tracking-[0.14em] text-ivory min-[420px]:text-[1.15rem] min-[420px]:tracking-[0.2em] sm:text-[1.45rem] sm:tracking-[0.26em]">Red Theory</span>
          <span className="mt-1 whitespace-nowrap font-mono text-[0.5rem] uppercase tracking-[0.24em] text-ivory-muted sm:text-[0.55rem] sm:tracking-[0.36em]">Law · Consultancy</span>
        </span>
      )}
    </Link>
  );
}
