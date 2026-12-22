import FeatureHero from "../components/FeatureHero";

const points = [
  {
    title: "Ask at any hour",
    text: "Type a question and get an answer in about five sentences.",
  },
  {
    title: "Plain language",
    text: "Explanations use simple words, so you don't need a finance background.",
  },
  {
    title: "Only about money",
    text: "It sticks to finances and banking, and says so when a question is off topic.",
  },
];

export default function ServiceAI() {
  return (
    <>
      <FeatureHero
        title="Meet your AI Teacher"
        text="A patient tutor for budgeting, saving, banking and bonds, built on Google's Gemini."
        to="/ai-teacher"
        action="Try the AI Teacher"
        image={
          <img
            src="/robothead.png"
            alt=""
            className="mx-auto h-48 w-auto lg:h-64"
          />
        }
      />
      <section className="wrap grid gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="space-y-8">
          {points.map((p) => (
            <div key={p.title}>
              <h2 className="text-2xl">{p.title}</h2>
              <p className="text-body mt-1.5 max-w-md text-lg">{p.text}</p>
            </div>
          ))}
        </div>
        <figure className="panel self-start">
          <figcaption className="mb-4 font-bold">
            Example conversation
          </figcaption>
          <div className="flex flex-col gap-3">
            <p className="bg-ink max-w-[85%] self-end rounded-2xl px-4 py-2.5 text-white">
              What is the 50/30/20 rule?
            </p>
            <p className="bg-ground max-w-[85%] self-start rounded-2xl px-4 py-2.5">
              It's a simple way to split the money you take home. About 50% goes
              to needs like rent and groceries. About 30% goes to wants, like
              eating out. The last 20% goes to savings and paying off debt. You
              can adjust the numbers to fit your life.
            </p>
          </div>
        </figure>
      </section>
    </>
  );
}
