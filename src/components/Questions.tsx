import { LuPlus } from "react-icons/lu";

const questions = [
  {
    q: "Does it connect to my bank?",
    a: "No. You add purchases yourself, or import a CSV file you've downloaded from your bank. It never asks for a bank login.",
  },
  {
    q: "How is “safe to spend” worked out?",
    a: "It starts with your monthly budget, takes off what you've spent, then sets aside the bills you haven't paid yet this month.",
  },
  {
    q: "What does it cost?",
    a: "Nothing. There are no paid plans and no ads.",
  },
  {
    q: "Can I leave and take my data?",
    a: "Yes. Settings has a download of your whole budget, and a button that deletes your account and everything in it.",
  },
];

export default function Questions() {
  return (
    <section className="wrap grid gap-x-12 gap-y-6 pb-20 lg:grid-cols-12 lg:pb-28">
      <h2 className="text-4xl tracking-tighter lg:col-span-4">
        Before you sign up
      </h2>
      <div className="border-line divide-line divide-y border-y lg:col-span-8">
        {questions.map(({ q, a }) => (
          <details key={q} name="questions" className="group">
            <summary className="flex min-h-16 list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {q}
              <LuPlus
                size={22}
                aria-hidden
                className="shrink-0 transition-transform group-open:rotate-45"
              />
            </summary>
            <p className="text-muted max-w-2xl pb-6 text-lg">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
