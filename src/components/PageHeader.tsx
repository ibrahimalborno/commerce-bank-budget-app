import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  children?: ReactNode;
  sample?: boolean;
}

/** `sample` marks pages whose numbers come from src/data/budget.ts. */
export default function PageHeader({
  title,
  children,
  sample,
}: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        <h1 className="text-3xl sm:text-4xl">{title}</h1>
        {children && <p className="text-body mt-1.5 max-w-2xl">{children}</p>}
      </div>
      {sample && <p className="text-body text-sm">Showing sample data</p>}
    </header>
  );
}
