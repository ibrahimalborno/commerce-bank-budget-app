import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface FeatureHeroProps {
  title: string;
  text: string;
  to: string;
  action: string;
  image?: ReactNode;
}

export default function FeatureHero({
  title,
  text,
  to,
  action,
  image,
}: FeatureHeroProps) {
  return (
    <section className="bg-mint">
      <div className="wrap flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center lg:py-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
          <p className="mt-4 text-lg">{text}</p>
          <Link to={to} className="btn btn-ink mt-7">
            {action}
          </Link>
        </div>
        {image}
      </div>
    </section>
  );
}
