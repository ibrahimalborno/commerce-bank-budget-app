import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { type BudgetData, sample } from "../data/budget";
import { BudgetContext, type Preferences } from "../lib/budgetContext";
import { load, save } from "../lib/storage";
import { summarize } from "../lib/summary";

const defaults: Preferences = {
  theme: "green",
  name: "",
  billReminders: true,
  limitWarnings: true,
};

export default function BudgetProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<BudgetData>(() => load("budget", sample));
  const [prefs, setPrefs] = useState(() => load("preferences", defaults));
  const [undoable, setUndoable] = useState<{
    message: string;
    before: BudgetData;
  } | null>(null);

  useEffect(() => save("budget", data), [data]);
  useEffect(() => save("preferences", prefs), [prefs]);
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = prefs.theme;
  }, [prefs.theme]);

  const summary = useMemo(() => summarize(data), [data]);

  return (
    <BudgetContext.Provider
      value={{
        ...data,
        ...summary,
        prefs,
        setPrefs: (change) => setPrefs((p) => ({ ...p, ...change })),
        update: (change, message) => {
          setUndoable(message ? { message, before: data } : null);
          setData({ ...data, ...change });
        },
        notice: undoable?.message ?? null,
        undo: () => {
          if (undoable) setData(undoable.before);
          setUndoable(null);
        },
        dismissNotice: () => setUndoable(null),
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}
