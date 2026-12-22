import { appName } from "../brand";

/** The mark is a room partly filled from the floor. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="4 3 24 26" className={className} aria-hidden>
      <path
        d="M16 4 27 9.5V22.500L16 28 5 22.500V9.500Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M5 17.500 16 23V28L5 22.500Z" fill="#8c6cf0" />
      <path d="M27 17.500 16 23V28L27 22.500Z" fill="#6a47e0" />
      <path d="M16 12 27 17.500 16 23 5 17.500Z" fill="#b69cff" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2 text-2xl font-extrabold tracking-[-0.055em]">
      <LogoMark />
      {appName}
    </span>
  );
}
