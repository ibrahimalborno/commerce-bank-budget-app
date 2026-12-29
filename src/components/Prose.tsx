import type { ReactNode } from "react";
import { useTitle } from "../lib/useTitle";

interface ProseProps {
  title: string;
  updated: string;
  sections: { heading: string; body: ReactNode }[];
}

/** A plain page of text, for the terms and the privacy policy. */
export default function Prose({ title, updated, sections }: ProseProps) {
  useTitle(title);
  return (
    <article className="wrap pt-10 pb-20 lg:pt-16">
      <h1 className="text-5xl tracking-tight sm:text-6xl">{title}</h1>
      <p className="text-muted mt-4">Last updated {updated}</p>
      <div className="mt-12 max-w-2xl space-y-10 text-lg leading-relaxed">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="mb-3 text-2xl">{s.heading}</h2>
            {s.body}
          </section>
        ))}
      </div>
    </article>
  );
}
