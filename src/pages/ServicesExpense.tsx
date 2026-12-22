import ExpenseTable from "../components/ExpenseTable";
import FeatureHero from "../components/FeatureHero";

export default function ServicesExpense() {
  return (
    <>
      <FeatureHero
        title="Find every charge in seconds"
        text="Search by seller, filter by category and sort by price to catch the charges that slip past you."
        to="/expensetable"
        action="Open expenses"
      />
      <section className="wrap py-14 lg:py-20">
        <h2 className="mb-5 text-3xl">Try it with sample expenses</h2>
        <ExpenseTable />
      </section>
    </>
  );
}
