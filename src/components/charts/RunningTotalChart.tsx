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
import { budgetLimit, month, runningTotal } from "../../data/budget";
import { dollars } from "../../lib/format";
import ChartTooltip from "./ChartTooltip";

/** How this month's spending built up, against the budget. */
export default function RunningTotalChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart
        data={runningTotal}
        margin={{ top: 12, right: 12, bottom: 0, left: 0 }}
      >
        <CartesianGrid vertical={false} stroke="#dcd6cb" />
        <XAxis
          dataKey="day"
          type="number"
          domain={[1, 30]}
          ticks={[1, 10, 20, 30]}
          tickFormatter={(day) => `${month.slice(0, 3)} ${day}`}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#575061", fontSize: 13 }}
          padding={{ left: 14, right: 14 }}
        />
        <YAxis
          width={56}
          domain={[0, 6000]}
          ticks={[0, 2000, 4000, 6000]}
          tickFormatter={dollars}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#575061", fontSize: 13 }}
        />
        <Tooltip
          content={<ChartTooltip title={(day) => `${month} ${day}`} />}
          cursor={{ stroke: "#8a8296" }}
        />
        <ReferenceLine
          y={budgetLimit}
          stroke="#575061"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          label={{
            value: `Ceiling ${dollars(budgetLimit)}`,
            position: "insideBottomLeft",
            fill: "#0f0c17",
            fontSize: 13,
            fontWeight: 600,
          }}
        />
        <Area
          type="stepAfter"
          dataKey="total"
          name="Spent so far"
          stroke="var(--color-signal-deep)"
          strokeWidth={2}
          fill="var(--color-signal-deep)"
          fillOpacity={0.1}
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
