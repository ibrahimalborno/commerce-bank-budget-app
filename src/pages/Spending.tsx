import PageTop from "../components/PageTop";
import SpendingExplorer from "../components/SpendingExplorer";
import { expenses, month } from "../data/budget";

const biggest = expenses.reduce(
  (a, b) => (b.category !== "Rent" && b.price > a.price ? b : a),
  {
    ...expenses[0],
    price: 0,
  },
);

export default function Spending() {
  return (
    <>
      <PageTop title="Where it all went." sample>
        {expenses.length} purchases in {month}. The biggest after rent was{" "}
        {biggest.seller.toLowerCase()}.
      </PageTop>
      <div className="slab paper flex-1">
        <div className="wrap pt-12 pb-32 lg:pt-16 lg:pb-24">
          <SpendingExplorer />
        </div>
      </div>
    </>
  );
}
