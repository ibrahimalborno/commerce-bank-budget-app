import CategoryBars from "../components/CategoryBars";
import MonthCompare from "../components/charts/MonthCompare";
import TrendChart from "../components/charts/TrendChart";
import FeatureHero from "../components/FeatureHero";

const features = [
  {
    title: "Watch the categories you care about",
    text: "Follow a few areas over six months and spot a change as it starts.",
    chart: <TrendChart />,
    caption: "Example: three watched categories",
  },
  {
    title: "Compare this month with the last",
    text: "Put two months side by side to see exactly where the difference came from.",
    chart: <MonthCompare />,
    caption: "Example: June and May",
  },
  {
    title: "Know where the money goes",
    text: "Every category is ranked by size, with its share of your spending.",
    chart: <CategoryBars />,
    caption: "Example: June spending",
  },
];

export default function ServiceBudget() {
  return (
    <>
      <FeatureHero
        title="See your money clearly"
        text="Charts that answer real questions: what changed, what's biggest and what's left."
        to="/spending-breakdown"
        action="Open reports"
      />
      <div className="wrap space-y-16 py-16 lg:space-y-24 lg:py-24">
        {features.map((f, i) => (
          <section
            key={f.title}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
          >
            <div className={i % 2 ? "lg:order-2" : ""}>
              <h2 className="text-3xl sm:text-4xl">{f.title}</h2>
              <p className="text-body mt-4 max-w-md text-lg">{f.text}</p>
            </div>
            <figure className="panel">
              <figcaption className="mb-4 font-bold">{f.caption}</figcaption>
              {f.chart}
            </figure>
          </section>
        ))}
      </div>
    </>
  );
}
