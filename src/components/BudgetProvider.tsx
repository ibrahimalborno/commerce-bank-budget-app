import { type ReactNode, useLayoutEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { BudgetData } from "../data/budget";
import { BudgetContext, type Preferences } from "../lib/budgetContext";
import { monthOf, todayIso } from "../lib/dates";
import {
  applyTheme,
  loadPreferences,
  savePreferences,
} from "../lib/preferences";
import { getUser, signOut } from "../lib/session";
import { summarize } from "../lib/summary";
import { type StoreMode, useBudgetStore } from "../lib/useBudgetStore";

interface BudgetProviderProps {
  children: ReactNode;
  /** Starts from the sample and never saves, for the public front page. */
  demo?: boolean;
}

export default function BudgetProvider({
  children,
  demo,
}: BudgetProviderProps) {
  const navigate = useNavigate();
  const [mode] = useState<StoreMode>(() =>
    demo ? "demo" : getUser() ? "account" : "browser",
  );
  const [notice, setNotice] = useState<{
    message: string;
    before?: BudgetData;
  } | null>(null);
  const store = useBudgetStore(mode, {
    signedOut: () => {
      signOut();
      navigate("/login", { state: { expired: true } });
    },
    replaced: () =>
      setNotice({
        message: "Your budget changed on another device. This is the latest.",
      }),
  });
  const { data } = store;

  const [prefs, setPrefs] = useState(loadPreferences);
  useLayoutEffect(() => applyTheme(prefs), [prefs]);

  const today = todayIso();
  const [picked, setPicked] = useState<string | null>(null);
  const month = picked ?? monthOf(today);
  const summary = useMemo(
    () => data && summarize(data, month, today),
    [data, month, today],
  );

  if (!data || !summary) {
    return (
      <div className="grid min-h-dvh place-content-center justify-items-center gap-5 p-6 text-center">
        {store.loadFailed ? (
          <>
            <p role="alert" className="text-xl font-semibold">
              We couldn't load your budget.
            </p>
            <button
              type="button"
              className="btn btn-brand"
              onClick={store.reload}
            >
              Try again
            </button>
          </>
        ) : (
          <p role="status" className="text-muted text-xl">
            Loading your budget…
          </p>
        )}
      </div>
    );
  }

  return (
    <BudgetContext.Provider
      value={{
        ...data,
        ...summary,
        mode,
        today,
        month,
        setMonth: (next) => setPicked(next === monthOf(today) ? null : next),
        prefs,
        setPrefs: (change: Partial<Preferences>) => {
          const next = { ...prefs, ...change };
          setPrefs(next);
          if (!demo) savePreferences(next);
        },
        update: (change, message) => {
          setNotice(message ? { message, before: data } : null);
          store.change({ ...data, ...change });
        },
        notice: notice && {
          message: notice.message,
          canUndo: notice.before !== undefined,
        },
        undo: () => {
          if (notice?.before) store.change(notice.before);
          setNotice(null);
        },
        dismissNotice: () => setNotice(null),
        saveState: store.saveState,
        flush: store.flush,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}
