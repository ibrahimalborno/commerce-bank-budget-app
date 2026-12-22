import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { type Category, monthlyTotals } from "../../data/budget";
import { dollars } from "../../lib/format";
import ChartTooltip from "./ChartTooltip";

const watched: { key: Category; color: string }[] = [
  { key: "Shopping", color: "var(--color-series-1)" },
  { key: "Food", color: "var(--color-series-2)" },
  { key: "Utilities", color: "var(--color-series-3)" },
];

/** Six months of spending in the watched categories. */
export default function TrendChart() {
  const last = monthlyTotals.length - 1;
  return (
    <div>
      <ul className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {watched.map(({ key, color }) => (
          <li key={key} className="flex items-center gap-2">
            <span className="h-1 w-4 rounded" style={{ background: color }} />
            {key}
          </li>
        ))}
      </ul>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart
          data={monthlyTotals}
          margin={{ top: 12, right: 48, bottom: 0, left: 0 }}
        >
          <CartesianGrid vertical={false} stroke="#e2e0d8" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#4b4942", fontSize: 13 }}
            padding={{ left: 8 }}
          />
          <YAxis
            width={48}
            tickLine={false}
            axisLine={false}
            tickFormatter={dollars}
            tick={{ fill: "#4b4942", fontSize: 13 }}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#8b887d" }} />
          {watched.map(({ key, color }) => (
            <Line
              key={key}
              dataKey={key}
              stroke={color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }}
              isAnimationActive={false}
            >
              <LabelList
                dataKey={key}
                content={({ x, y, index, value }) =>
                  index === last ? (
                    <text
                      x={Number(x) + 8}
                      y={Number(y) + 4}
                      fontSize={13}
                      fontWeight={600}
                      fill="#14130f"
                    >
                      {dollars(Number(value))}
                    </text>
                  ) : null
                }
              />
            </Line>
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
