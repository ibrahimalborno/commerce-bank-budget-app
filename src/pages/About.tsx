export default function About() {
  return (
    <>
      <section className="bg-mint">
        <div className="wrap py-12 lg:py-16">
          <h1 className="max-w-3xl text-4xl font-extrabold sm:text-5xl">
            Built by students, for people who budget
          </h1>
          <p className="mt-4 max-w-2xl text-lg">
            Mint Condition is a group project from a data science class at the
            University of Missouri–Kansas City, overseen by Commerce Bank.
          </p>
        </div>
      </section>
      <div className="wrap grid gap-10 py-16 md:grid-cols-2 lg:py-20">
        <section>
          <h2 className="text-2xl">The team</h2>
          <p className="text-body mt-3 max-w-md text-lg">
            Four students built the app in April and May 2025, from the
            interface to the database.
          </p>
          <a
            href="https://github.com/Dnewsum/UMKC_Budget_App"
            className="text-link mt-3 inline-flex min-h-11 items-center"
          >
            See the team's code on GitHub
          </a>
        </section>
        <section>
          <h2 className="text-2xl">Before you use it</h2>
          <p className="text-body mt-3 max-w-md text-lg">
            This is a class demo. Please don't enter real bank details or a
            password you use anywhere else.
          </p>
        </section>
      </div>
    </>
  );
}
