import { Link } from "react-router-dom";
import { appName } from "../brand";

const beliefs = [
  {
    title: "One clear answer",
    text: "You shouldn't have to study a spreadsheet to know if you can afford dinner. We set your bills aside first, then show what's safe to spend.",
  },
  {
    title: "You stay in control",
    text: "Your budget follows your plan, not ours. Choose your own limits, bills and goals, and change them whenever life does.",
  },
  {
    title: "Less work every month",
    text: "Import purchases from your bank's file, set a bill once and see it every month. Budgeting only helps if you can keep it up.",
  },
];

const milestones = [
  {
    year: "2025",
    text: "Four students at the University of Missouri–Kansas City build a budgeting app called Mint Condition, from the first sketch to the database.",
  },
  {
    year: "2026",
    text: `The app is redesigned from the ground up and becomes ${appName}, with accounts, bank imports, repeating bills and savings goals.`,
  },
];

export default function About() {
  return (
    <>
      <section className="bg-panel text-on-panel mx-2 rounded-[2rem] sm:mx-4 sm:rounded-[2.5rem]">
        <div className="wrap py-16 lg:py-28">
          <h1 className="max-w-4xl text-5xl leading-[1.02] tracking-tighter sm:text-7xl lg:text-[5.25rem]">
            Money should feel{" "}
            <span className="text-panel-accent">clear, not stressful</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg sm:text-xl">
            {appName} brings your purchases, cards, bills and goals together, so
            you always know where you stand and what you can do next.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-x-12 gap-y-6 py-16 lg:grid-cols-12 lg:py-28">
        <h2 className="text-3xl lg:col-span-4">Our mission</h2>
        <p className="text-3xl leading-tight font-semibold tracking-tight sm:text-5xl lg:col-span-8">
          Give everyone the confidence to spend, save and plan without
          second-guessing.
        </p>
      </section>

      <section className="bg-surface">
        <div className="wrap grid gap-x-12 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
          <h2 className="text-3xl lg:col-span-4">What we believe</h2>
          <dl className="divide-line divide-y lg:col-span-8">
            {beliefs.map((b) => (
              <div
                key={b.title}
                className="grid gap-2 py-7 first:pt-0 last:pb-0 sm:grid-cols-2 sm:gap-8"
              >
                <dt className="text-2xl font-bold tracking-tight">{b.title}</dt>
                <dd className="text-muted text-lg">{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap grid gap-x-12 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
        <h2 className="text-3xl lg:col-span-4">Our story</h2>
        <div className="lg:col-span-8">
          <ol className="grid gap-10 sm:grid-cols-2">
            {milestones.map((m) => (
              <li key={m.year}>
                <p className="text-brand text-6xl font-bold tracking-tighter">
                  {m.year}
                </p>
                <p className="text-muted mt-3 text-lg">{m.text}</p>
              </li>
            ))}
          </ol>
          <a
            href="https://github.com/Dnewsum/UMKC_Budget_App"
            className="text-link mt-6 inline-flex min-h-11 items-center"
          >
            See the original team's work
          </a>
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap grid gap-x-12 gap-y-6 py-16 lg:grid-cols-12 lg:py-24">
          <h2 className="text-3xl lg:col-span-4">Your privacy</h2>
          <div className="space-y-5 text-lg lg:col-span-8">
            <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
              We never ask for your bank login or your full card number.
            </p>
            <p className="max-w-2xl">
              Cards are saved with a name and their last four digits, and your
              password is never stored in readable form. There are no ads and no
              trackers. As with any account, choose a password you don't use
              anywhere else.
            </p>
            <p className="text-muted max-w-2xl text-base">
              {appName} is an independent project. It isn't a bank, and it
              doesn't give financial advice.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap py-16 text-center lg:py-28">
        <h2 className="text-5xl tracking-tighter sm:text-7xl">
          See what's safe to spend
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/signup" className="btn btn-brand min-h-13 px-7 text-lg">
            Create an account
          </Link>
          <Link
            to="/overview"
            className="btn bg-soft min-h-13 px-7 text-lg hover:opacity-90"
          >
            Try the demo
          </Link>
        </div>
      </section>
    </>
  );
}
