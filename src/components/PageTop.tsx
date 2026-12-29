import type { ReactNode } from "react";
import { useTitle } from "../lib/useTitle";

interface PageTopProps {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}

export default function PageTop({ title, children, action }: PageTopProps) {
  useTitle(title);
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        {children && <p className="text-muted mt-2 text-lg">{children}</p>}
      </div>
      {action}
    </div>
  );
}
