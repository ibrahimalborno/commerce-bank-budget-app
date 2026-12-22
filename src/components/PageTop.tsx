import type { ReactNode } from "react";

interface PageTopProps {
  title: string;
  children?: ReactNode;
  /** Marks pages whose numbers come from src/data/budget.ts. */
  sample?: boolean;
}

/** Dark heading area. The page's paper slab overlaps its bottom edge. */
export default function PageTop({ title, children, sample }: PageTopProps) {
  return (
    <div className="wrap pt-8 pb-20 sm:pt-12 sm:pb-24">
      <h1 className="display max-w-4xl">{title}</h1>
      {children && (
        <p className="text-haze mt-5 max-w-2xl text-lg sm:text-xl">
          {children}
        </p>
      )}
      {sample && <p className="meta text-haze mt-4">Sample data</p>}
    </div>
  );
}
