import { appName } from "../brand";

export default function About() {
  return (
    <>
      <div className="wrap pt-16 pb-24 lg:pb-32">
        <h1 className="display max-w-4xl">
          Four students, two months, one budget.
        </h1>
        <p className="text-haze mt-7 max-w-2xl text-xl">
          {appName} began as Mint Condition, a group project from a data science
          class at the University of Missouri–Kansas City. Commerce Bank oversaw
          the project.
        </p>
      </div>
      <div className="slab paper flex-1">
        <div className="wrap grid gap-14 py-16 pb-28 md:grid-cols-2 lg:py-24 lg:pb-36">
          <section>
            <h2 className="text-4xl">Who made it</h2>
            <p className="text-stone mt-4 max-w-md text-lg">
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
            <h2 className="text-4xl">Before you use it</h2>
            <p className="text-stone mt-4 max-w-md text-lg">
              This is a class demo. Please don't enter real bank details or a
              password you use anywhere else.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
