import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useBudget } from "../../lib/budgetContext";
import { daysIn, monthName, monthShort } from "../../lib/dates";
import { dollars } from "../../lib/format";
import ChartTooltip from "./ChartTooltip";

const tick = { fill: "var(--color-muted)", fontSize: 13 };

const STEP = 2000; // dollars between lines on the scale

/** How this month's spending built up, against the budget. */
export default function RunningTotalChart() {
  const { month, runningTotal, budgetLimit, spent } = useBudget();
  const steps = Math.floor(Math.max(budgetLimit, spent) / STEP) + 1;
  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart
        data={runningTotal}
        margin={{ top: 12, right: 8, bottom: 0, left: 0 }}
      >
        <CartesianGrid vertical={false} stroke="var(--color-line)" />
        <XAxis
          dataKey="day"
          type="number"
          domain={[1, daysIn(month)]}
          ticks={[1, 10, 20, daysIn(month)]}
          tickFormatter={(day) => `${monthShort(month)} ${day}`}
          tickLine={false}
          axisLine={false}
          tick={tick}
          padding={{ left: 14, right: 20 }}
        />
        <YAxis
          width={60}
          domain={[0, steps * STEP]}
          tickCount={Math.min(steps, 5) + 1}
          tickFormatter={dollars}
          tickLine={false}
          axisLine={false}
          tick={tick}
        />
        <Tooltip
          content={
            <ChartTooltip title={(day) => `${monthName(month)} ${day}`} />
          }
          cursor={{ stroke: "var(--color-edge)" }}
        />
        <ReferenceLine
          y={budgetLimit}
          stroke="var(--color-muted)"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          label={{
            value: `Budget ${dollars(budgetLimit)}`,
            position: "insideBottomLeft",
            fill: "var(--color-ink)",
            fontSize: 13,
            fontWeight: 600,
          }}
        />
        <Area
          type="stepAfter"
          dataKey="total"
          name="Spent so far"
          stroke="var(--color-brand)"
          strokeWidth={2.5}
          fill="var(--color-brand)"
          fillOpacity={0.12}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
