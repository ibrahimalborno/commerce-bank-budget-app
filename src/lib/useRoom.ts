import { useState } from "react";
import { budgetLimit, daysLeft, spent, splurges } from "../data/budget";
import { getBudgetStatus } from "./budgetStatus";

const messages = {
  good: "Plenty of space up there.",
  medium: "Mind your head.",
  bad: "You're touching the ceiling.",
  over: "Straight through the roof.",
};

/** What's left of the budget, with any splurges being tried out. */
export function useRoom() {
  const [selected, setSelected] = useState<string[]>([]);
  const added = splurges
    .filter((s) => selected.includes(s.id))
    .reduce((t, s) => t + s.price, 0);
  const total = spent + added;
  const left = budgetLimit - total;
  const status = left < 0 ? "over" : getBudgetStatus(total, budgetLimit);
  const color = {
    good: "text-signal",
    medium: "text-amber",
    bad: "text-coral",
    over: "text-coral",
  }[status];
  return {
    selected,
    setSelected,
    added,
    left,
    perDay: left / daysLeft,
    message: messages[status],
    color,
  };
}
