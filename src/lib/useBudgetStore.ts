import { isAxiosError } from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import AxiosAPI from "../AxiosAPI";
import { type BudgetData, emptyBudget } from "../data/budget";
import { makeSample } from "../data/sample";
import { todayIso } from "./dates";
import { load, save } from "./storage";

/** Where changes go: nowhere, this browser, or the person's account. */
export type StoreMode = "demo" | "browser" | "account";
export type SaveState = "saved" | "saving" | "failed";

const PAUSE = 500; // milliseconds without changes before saving
const statusOf = (err: unknown) =>
  isAxiosError(err) ? err.response?.status : undefined;

export function useBudgetStore(
  mode: StoreMode,
  on: { signedOut: () => void; replaced: () => void },
) {
  const [data, setData] = useState<BudgetData | null>(() => {
    if (mode === "account") return null;
    const sample = makeSample(todayIso());
    return mode === "browser" ? load("budget-v2", sample) : sample;
  });
  const [loadFailed, setLoadFailed] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("saved");

  // Read by saves that are already running, so they can't be state.
  const latest = useRef(data);
  const version = useRef(0);
  const unsaved = useRef(false);
  const running = useRef<Promise<void> | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const events = useRef(on);
  useEffect(() => {
    events.current = on;
  });

  const reload = useCallback(async () => {
    setLoadFailed(false);
    try {
      const res = await AxiosAPI.get<{
        data: BudgetData | null;
        version: number;
      }>("/budget");
      version.current = res.data.version;
      latest.current = res.data.data ?? emptyBudget;
      unsaved.current = false;
      setData(latest.current);
      setSaveState("saved");
    } catch (err) {
      if (statusOf(err) === 401) events.current.signedOut();
      else setLoadFailed(true);
    }
  }, []);

  useEffect(() => {
    if (mode === "account") reload();
  }, [mode, reload]);

  /** Saves now. Changes made while saving are sent right after. */
  const flush = useCallback(async () => {
    clearTimeout(timer.current);
    if (running.current) await running.current;
    if (!unsaved.current) return true;

    const send = async () => {
      while (unsaved.current) {
        unsaved.current = false;
        try {
          const res = await AxiosAPI.put<{ version: number }>("/budget", {
            version: version.current,
            data: latest.current,
          });
          version.current = res.data.version;
        } catch (err) {
          const status = statusOf(err);
          if (status === 409) {
            await reload();
            events.current.replaced();
            return;
          }
          unsaved.current = true;
          setSaveState("failed");
          if (status === 401) events.current.signedOut();
          return;
        }
      }
      setSaveState("saved");
    };
    running.current = send();
    await running.current;
    running.current = null;
    return !unsaved.current;
  }, [reload]);

  const change = useCallback(
    (next: BudgetData) => {
      latest.current = next;
      setData(next);
      if (mode === "browser") save("budget-v2", next);
      if (mode !== "account") return;
      unsaved.current = true;
      setSaveState("saving");
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, PAUSE);
    },
    [mode, flush],
  );

  // Leaving the app screens saves. Closing the tab too soon asks first.
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (unsaved.current || running.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => {
      window.removeEventListener("beforeunload", warn);
      flush();
    };
  }, [flush]);

  return { data, change, saveState, flush, loadFailed, reload };
}
