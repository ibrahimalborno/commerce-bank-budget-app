import ExpenseTable from "../components/ExpenseTable";
import PageHeader from "../components/PageHeader";
import { month, year } from "../data/budget";

export default function ExpenseTablePage() {
  return (
    <>
      <PageHeader title="Expenses" sample>
        Everything you spent in {month} {year}
      </PageHeader>
      <ExpenseTable />
    </>
  );
}
