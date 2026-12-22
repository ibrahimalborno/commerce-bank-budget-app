import { budgetLimit, byCategory } from "../data/budget";
import { dollars } from "../lib/format";

// Isometric room: the floor is a diamond W wide and D deep each way from its
// centre, and the ceiling sits H above it. H stands for the whole budget.
const W = 170;
const D = 85;
const H = 270;
const CX = 190;
const FLOOR = 520;

const tones = [
  { top: "#b69cff", left: "#8c6cf0", right: "#6a47e0" },
  { top: "#d8caff", left: "#ab93f5", right: "#8667e8" },
];
const picked = { top: "#ffffff", left: "#e6defc", right: "#cbbdf2" };
const extra = { top: "#ff9d84", left: "#ff7a59", right: "#d9583a" };

const pts = (list: number[][]) => list.map((p) => p.join(",")).join(" ");
const front = (h: number) => [CX, FLOOR - h];
const left = (h: number) => [CX - W, FLOOR - D - h];
const right = (h: number) => [CX + W, FLOOR - D - h];
const back = (h: number) => [CX, FLOOR - 2 * D - h];

function Slab({
  from,
  to,
  tone,
  className,
}: {
  from: number;
  to: number;
  tone: typeof picked;
  className?: string;
}) {
  return (
    <g
      className={className}
      stroke="#0f0c17"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <polygon
        points={pts([left(from), front(from), front(to), left(to)])}
        fill={tone.left}
      />
      <polygon
        points={pts([front(from), right(from), right(to), front(to)])}
        fill={tone.right}
      />
      <polygon
        points={pts([left(to), front(to), right(to), back(to)])}
        fill={tone.top}
      />
    </g>
  );
}

interface BudgetRoomProps {
  /** Money added on top of what is already spent. */
  added?: number;
  highlight?: string | null;
}

/** Spending stacked from the floor. The empty space above it is what's left. */
export default function BudgetRoom({ added = 0, highlight }: BudgetRoomProps) {
  const scale = H / budgetLimit;
  let height = 0;
  const slabs = byCategory.map((c, i) => {
    const from = height;
    height += c.amount * scale;
    return {
      ...c,
      from,
      to: height,
      tone: c.category === highlight ? picked : tones[i % 2],
    };
  });
  const spent = byCategory.reduce((t, c) => t + c.amount, 0) + added;
  const left$ = budgetLimit - spent;

  return (
    <svg
      viewBox="0 0 380 540"
      className="mx-auto w-full max-w-md"
      role="img"
      aria-label={
        left$ >= 0
          ? `A room filled with ${dollars(spent)} of spending, with ${dollars(left$)} of space below the ceiling`
          : `A room filled past its ceiling by ${dollars(-left$)}`
      }
    >
      <polygon
        points={pts([left(0), back(0), back(H), left(H)])}
        fill="#1c1829"
      />
      <polygon
        points={pts([back(0), right(0), right(H), back(H)])}
        fill="#231e33"
      />
      {[0.25, 0.5, 0.75].map((r) => (
        <polyline
          key={r}
          points={pts([left(H * r), back(H * r), right(H * r)])}
          fill="none"
          stroke="#3a3350"
        />
      ))}
      <polyline points={pts([back(0), back(H)])} stroke="#3a3350" />

      {slabs.map((s) => (
        <Slab key={s.category} from={s.from} to={s.to} tone={s.tone} />
      ))}
      {added > 0 && (
        <Slab
          key={added}
          from={height}
          to={height + added * scale}
          tone={extra}
          className="drop"
        />
      )}

      <g
        fill="none"
        stroke={left$ >= 0 ? "#b69cff" : "#ffffff"}
        strokeWidth="2.500"
        strokeLinejoin="round"
      >
        <polygon points={pts([left(H), front(H), right(H), back(H)])} />
        <path d={`M${left(0)}L${left(H)}M${right(0)}L${right(H)}`} />
        <path
          d={`M${front(0)}L${front(H)}`}
          strokeDasharray="2 7"
          strokeLinecap="round"
        />
      </g>
      {left$ >= 0 && (
        <text
          transform={`matrix(1 -.5 0 1 ${left(H)[0] + 36} ${left(H)[1] + 8})`}
          fill="#fff"
          fontSize="19"
          fontWeight="700"
          letterSpacing="-.4"
        >
          {dollars(budgetLimit)} ceiling
        </text>
      )}
    </svg>
  );
}
