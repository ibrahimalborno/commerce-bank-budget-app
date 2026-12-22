import type { ReactNode } from "react";
import BudgetRoom from "./BudgetRoom";

/** Form on paper beside the room. */
export default function AuthShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="wrap grid flex-1 items-center gap-12 pt-10 pb-24 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
      <div className="paper rounded-[2rem] p-7 sm:p-11">
        <h1 className="mb-8 text-5xl tracking-[-0.06em] sm:text-6xl">
          {title}
        </h1>
        {children}
      </div>
      <div aria-hidden className="hidden lg:block">
        <BudgetRoom />
      </div>
    </div>
  );
}
