import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { categories, categoryColor } from "../../data/budget";
import { useBudget } from "../../lib/budgetContext";
import { dollars } from "../../lib/format";
import ChartTooltip from "./ChartTooltip";

const tick = { fill: "var(--color-muted)", fontSize: 13 };

/** Six months of spending, stacked by category. */
export default function MonthsChart() {
  const { months } = useBudget();
  return (
    <>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart
          data={months}
          margin={{ top: 8, right: 0, bottom: 0, left: 0 }}
        >
          <CartesianGrid vertical={false} stroke="var(--color-line)" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={tick}
          />
          <YAxis
            width={56}
            tickFormatter={dollars}
            tickLine={false}
            axisLine={false}
            tick={tick}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ fill: "var(--color-soft)", opacity: 0.6 }}
          />
          {categories.map((c) => (
            <Bar
              key={c}
              dataKey={c}
              stackId="month"
              fill={categoryColor[c]}
              stroke="var(--color-surface)"
              strokeWidth={2}
              maxBarSize={44}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
        {categories.map((c) => (
          <li key={c} className="flex items-center gap-2">
            <span
              className="size-3 rounded"
              style={{ background: categoryColor[c] }}
            />
            {c}
          </li>
        ))}
      </ul>
    </>
  );
}
