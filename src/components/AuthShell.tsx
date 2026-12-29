import type { ReactNode } from "react";
import { wholeMonth } from "../data/sample";
import { useTitle } from "../lib/useTitle";
import CardFace from "./CardFace";

const { cards } = wholeMonth("2026-01");

/** A form beside a fan of sample cards. */
export default function AuthShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  useTitle(title);
  return (
    <div className="wrap grid flex-1 items-stretch gap-6 pt-4 pb-16 lg:grid-cols-2">
      <div className="card sm:p-10">
        <h1 className="mb-7 text-4xl">{title}</h1>
        {children}
      </div>
      <div
        aria-hidden
        className="bg-panel hidden place-content-center overflow-hidden rounded-3xl p-10 lg:grid"
      >
        <div className="w-80 -rotate-6">
          {cards.map((card, i) => (
            <div key={card.id} className={i ? "relative -mt-[38%]" : ""}>
              <CardFace card={card} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
