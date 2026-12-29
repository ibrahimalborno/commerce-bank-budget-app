import { type FormEvent, useState } from "react";
import type { Goal } from "../data/budget";
import { useBudget } from "../lib/budgetContext";
import Modal from "./Modal";

/** Adds a goal, or changes the one given. */
export default function GoalForm({
  goal,
  onClose,
}: {
  goal?: Goal;
  onClose: () => void;
}) {
  const { goals, update } = useBudget();
  const [name, setName] = useState(goal?.name ?? "");
  const [target, setTarget] = useState(goal ? String(goal.target) : "");
  const [saved, setSaved] = useState(goal ? String(goal.saved) : "0");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Goal = {
      id: goal?.id ?? crypto.randomUUID(),
      name: name.trim(),
      target: Number(target),
      saved: Number(saved),
    };
    update(
      {
        goals: goal
          ? goals.map((g) => (g.id === goal.id ? next : g))
          : [...goals, next],
      },
      `${goal ? "Changed" : "Added"} ${next.name}`,
    );
    onClose();
  };

  const remove = () => {
    if (!goal) return;
    update(
      { goals: goals.filter((g) => g.id !== goal.id) },
      `Removed ${goal.name}`,
    );
    onClose();
  };

  return (
    <Modal title={goal ? "Change goal" : "Add a goal"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="goal-name" className="field-label">
            Name
          </label>
          <input
            id="goal-name"
            className="field"
            placeholder="Concert trip"
            maxLength={30}
            pattern=".*\S.*"
            title="Give the goal a name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="goal-target" className="field-label">
              Target ($)
            </label>
            <input
              id="goal-target"
              type="number"
              inputMode="decimal"
              min="1"
              max="10000000"
              step="0.01"
              className="field"
              required
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="goal-saved" className="field-label">
              Saved so far ($)
            </label>
            <input
              id="goal-saved"
              type="number"
              inputMode="decimal"
              min="0"
              max="10000000"
              step="0.01"
              className="field"
              required
              value={saved}
              onChange={(e) => setSaved(e.target.value)}
            />
          </div>
        </div>
        <div className="flex gap-2">
          {goal && (
            <button type="button" className="btn btn-line" onClick={remove}>
              Remove
            </button>
          )}
          <button type="submit" className="btn btn-brand flex-1">
            {goal ? "Save goal" : "Add goal"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
