import { appName } from "../brand";

/** A pie with the slice you have left lifted out. */
export function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
      <rect width="32" height="32" rx="9" fill="var(--color-brand)" />
      <path d="M15 8a9 9 0 1 0 9 9h-9Z" fill="var(--color-on-brand)" />
      <path
        d="M18.500 5.500a8.500 8.500 0 0 1 8.500 8.500h-8.500Z"
        fill="var(--color-panel-accent)"
      />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
      <LogoMark />
      {appName}
    </span>
  );
}
