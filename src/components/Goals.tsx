import { useState } from "react";
import { LuPencil } from "react-icons/lu";
import type { Goal } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import { dollars } from "../lib/format";
import GoalForm from "./GoalForm";
import Meter from "./Meter";

const STEP = 25;

export default function Goals({ editable }: { editable?: boolean }) {
  const { goals, update } = useBudget();
  const [editing, setEditing] = useState<Goal | null>(null);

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
    <>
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
                {editable && (
                  <button
                    type="button"
                    className="icon-btn text-muted"
                    aria-label={`Change ${g.name}`}
                    onClick={() => setEditing(g)}
                  >
                    <LuPencil size={17} aria-hidden />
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
      {editing && <GoalForm goal={editing} onClose={() => setEditing(null)} />}
    </>
  );
}
