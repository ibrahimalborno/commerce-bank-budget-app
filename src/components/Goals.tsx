import { useBudget } from "../lib/budgetContext";
import { dollars } from "../lib/format";
import Meter from "./Meter";

const STEP = 25;

export default function Goals({
  onRemove,
}: {
  onRemove?: (id: string) => void;
}) {
  const { goals, update } = useBudget();

  const addTo = (id: string) =>
    update({
      goals: goals.map((g) =>
        g.id === id ? { ...g, saved: Math.min(g.target, g.saved + STEP) } : g,
      ),
    });

  if (goals.length === 0) {
    return <p className="text-muted">No goals yet. Add one to start saving.</p>;
  }

  return (
    <ul className="space-y-4">
      {goals.map((g) => (
        <li key={g.id}>
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-semibold">{g.name}</p>
              <p className="text-muted text-sm">
                {g.saved >= g.target
                  ? "You made it!"
                  : `${dollars(g.saved)} of ${dollars(g.target)}`}
              </p>
            </div>
            <div className="flex shrink-0">
              {onRemove && (
                <button
                  type="button"
                  className="btn text-muted hover:bg-soft px-3 text-sm"
                  aria-label={`Remove ${g.name}`}
                  onClick={() => onRemove(g.id)}
                >
                  Remove
                </button>
              )}
              <button
                type="button"
                className="btn btn-soft px-4 text-sm"
                aria-label={`Add $${STEP} to ${g.name}`}
                disabled={g.saved >= g.target}
                onClick={() => addTo(g.id)}
              >
                +${STEP}
              </button>
            </div>
          </div>
          <Meter label={`${g.name} saved`} value={g.saved} max={g.target} />
        </li>
      ))}
    </ul>
  );
}
