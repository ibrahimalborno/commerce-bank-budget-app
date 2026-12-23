import { createContext, useContext } from "react";
import type { BudgetData } from "../data/budget";
import type { summarize } from "./summary";
import type { SaveState, StoreMode } from "./useBudgetStore";

export const themes = {
  green: { label: "Green", colors: ["#0c6b45", "#d8f0df"] },
  blue: { label: "Blue", colors: ["#2f55e8", "#ff7a59"] },
  navy: { label: "Navy", colors: ["#0b2233", "#7ff0d2"] },
};
export type Theme = keyof typeof themes;

export interface Preferences {
  theme: Theme;
  name: string;
  billReminders: boolean;
  limitWarnings: boolean;
}

export interface Budget extends BudgetData, ReturnType<typeof summarize> {
  mode: StoreMode;
  today: string;
  /** The month on screen, as YYYY-MM. */
  month: string;
  setMonth: (month: string) => void;
  prefs: Preferences;
  setPrefs: (change: Partial<Preferences>) => void;
  /** Changes the data. With a message, the change can be undone. */
  update: (change: Partial<BudgetData>, message?: string) => void;
  notice: { message: string; canUndo: boolean } | null;
  undo: () => void;
  dismissNotice: () => void;
  saveState: SaveState;
  /** Saves any changes right away. Resolves to whether they are saved. */
  flush: () => Promise<boolean>;
}

export const BudgetContext = createContext<Budget | null>(null);

export function useBudget(): Budget {
  const budget = useContext(BudgetContext);
  if (!budget) throw new Error("useBudget needs a BudgetProvider above it");
  return budget;
}
