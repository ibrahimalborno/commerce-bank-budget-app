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

interface BudgetProviderProps {
  children: ReactNode;
  /** Starts from the sample and never saves, for the public front page. */
  demo?: boolean;
}

export default function BudgetProvider({
  children,
  demo,
}: BudgetProviderProps) {
  const [data, setData] = useState<BudgetData>(() =>
    demo ? sample : load("budget", sample),
  );
  const [prefs, setPrefs] = useState(() => load("preferences", defaults));
  const [undoable, setUndoable] = useState<{
    message: string;
    before: BudgetData;
  } | null>(null);

  useEffect(() => {
    if (!demo) save("budget", data);
  }, [demo, data]);
  useEffect(() => {
    if (!demo) save("preferences", prefs);
  }, [demo, prefs]);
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
