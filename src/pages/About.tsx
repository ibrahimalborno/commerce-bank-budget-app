import { appName } from "../brand";

export default function About() {
  return (
    <>
      <div className="wrap pt-12 pb-14">
        <h1 className="max-w-3xl text-5xl tracking-tight sm:text-6xl">
          Four students, two months, one budget.
        </h1>
        <p className="text-muted mt-6 max-w-2xl text-xl">
          {appName} began as Mint Condition, a group project from a data science
          class at the University of Missouri–Kansas City. Commerce Bank oversaw
          the project.
        </p>
      </div>
      <div className="bg-surface flex-1">
        <div className="wrap grid gap-14 py-14 md:grid-cols-2 lg:py-20">
          <section>
            <h2 className="text-3xl">Who made it</h2>
            <p className="text-muted mt-4 max-w-md text-lg">
              A team of four built the first version in April and May 2025, from
              the interface to the database.
            </p>
            <a
              href="https://github.com/Dnewsum/UMKC_Budget_App"
              className="text-link mt-5 inline-flex min-h-11 items-center"
            >
              See the team's original code
            </a>
          </section>
          <section>
            <h2 className="text-3xl">Before you use it</h2>
            <p className="text-muted mt-4 max-w-md text-lg">
              This is a class demo. Please don't enter real bank details or a
              password you use anywhere else.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
