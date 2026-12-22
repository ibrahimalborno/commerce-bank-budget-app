import { LuCircleAlert, LuCircleCheck, LuTriangleAlert } from "react-icons/lu";
import { BAD_FROM, MEDIUM_FROM, getBudgetStatus } from "../lib/budgetStatus";
import { dollars, percent } from "../lib/format";

const statuses = {
  good: { label: "On track", Icon: LuCircleCheck, text: "text-good" },
  medium: { label: "Getting close", Icon: LuCircleAlert, text: "text-warn" },
  bad: {
    label: "Near or over your limit",
    Icon: LuTriangleAlert,
    text: "text-bad",
  },
};

const R = 120;
const CX = 150;
const CY = 140;

function point(ratio: number, radius: number) {
  const angle = Math.PI * (1 - ratio);
  return [CX + radius * Math.cos(angle), CY - radius * Math.sin(angle)];
}

function arc(to: number) {
  const [x, y] = point(to, R);
  return `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${x} ${y}`;
}

interface BudgetGaugeProps {
  spent: number;
  limit: number;
}

/** Drawn for the yellow panel: the arc fills as the budget is used. */
export default function BudgetGauge({ spent, limit }: BudgetGaugeProps) {
  const ratio = spent / limit;
  const status = getBudgetStatus(spent, limit);
  const { label, Icon, text } = statuses[status];
  const left = limit - spent;

  return (
    <div className="mx-auto w-full max-w-sm text-center">
      <div className="relative">
        <svg
          viewBox="0 0 300 156"
          className="w-full"
          role="img"
          aria-label={`${percent(ratio)} of the ${dollars(limit)} budget used`}
        >
          <path
            d={arc(1)}
            fill="none"
            stroke="#14130f"
            strokeOpacity=".16"
            strokeWidth="26"
          />
          <path
            d={arc(Math.min(ratio, 1))}
            fill="none"
            stroke={status === "bad" ? "#b42318" : "#14130f"}
            strokeWidth="26"
          />
          {[MEDIUM_FROM, BAD_FROM].map((mark) => {
            const [x1, y1] = point(mark, R - 13);
            const [x2, y2] = point(mark, R + 13);
            return (
              <line
                key={mark}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#f8d600"
                strokeWidth="3"
              />
            );
          })}
        </svg>
        <p className="absolute inset-x-0 bottom-0 leading-none">
          <span className="block text-4xl font-extrabold tracking-tight sm:text-5xl">
            {dollars(Math.abs(left))}
          </span>
          <span className="mt-2 block font-semibold">
            {left >= 0 ? "left to spend" : "over budget"}
          </span>
        </p>
      </div>
      <p className="mt-5">
        {dollars(spent)} of {dollars(limit)} used ({percent(ratio)})
      </p>
      <p
        className={`mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-semibold ${text}`}
      >
        <Icon size={18} aria-hidden />
        {label}
      </p>
    </div>
  );
}
