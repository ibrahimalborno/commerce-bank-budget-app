import { type PayCard, cardColors } from "../data/budget";

/** A payment card. The caller sets the width. */
export default function CardFace({ card }: { card: Omit<PayCard, "id"> }) {
  return (
    <span
      className="relative flex aspect-[1.6] w-full flex-col justify-between overflow-hidden rounded-2xl p-5 text-left text-white ring-1 ring-white/25"
      style={{ background: cardColors[card.color] }}
    >
      <svg
        viewBox="0 0 160 100"
        aria-hidden
        className="absolute inset-0 size-full"
      >
        <circle cx="138" cy="92" r="58" fill="#fff" opacity=".1" />
        <circle cx="138" cy="92" r="34" fill="#fff" opacity=".12" />
      </svg>
      <span className="relative flex items-baseline justify-between gap-3">
        <span className="truncate text-lg font-bold">
          {card.name || "Card name"}
        </span>
        <span className="text-sm font-medium">{card.kind}</span>
      </span>
      <svg viewBox="0 0 40 30" aria-hidden className="relative w-10">
        <rect width="40" height="30" rx="6" fill="#f2d28b" />
        <path
          d="M0 11h13v8H0M40 11H27v8h13M13 0v30M27 0v30"
          fill="none"
          stroke="#8f6d22"
          strokeWidth="1.2"
        />
      </svg>
      <span className="relative flex items-end justify-between gap-3">
        <span className="text-lg font-medium tracking-wider tabular-nums">
          <span aria-hidden>•••• </span>
          {card.last4 || "0000"}
        </span>
        <span className="text-lg font-extrabold italic">{card.network}</span>
      </span>
    </span>
  );
}
