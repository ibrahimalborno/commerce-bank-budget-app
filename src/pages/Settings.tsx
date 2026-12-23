import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import PageTop from "../components/PageTop";
import ThemePicker from "../components/ThemePicker";
import { emptyBudget } from "../data/budget";
import { makeSample } from "../data/sample";
import { useBudget } from "../lib/budgetContext";
import { getUser } from "../lib/session";

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <label className="flex min-h-13 cursor-pointer items-center justify-between gap-4 font-medium">
      {label}
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span className="bg-edge peer-checked:bg-brand peer-focus-visible:outline-brand after:bg-surface h-8 w-14 shrink-0 rounded-full p-1 outline-offset-2 transition-colors peer-focus-visible:outline-3 after:block after:size-6 after:rounded-full after:transition-transform peer-checked:after:translate-x-6" />
    </label>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card">
      <h2 className="mb-4 text-xl">{title}</h2>
      {children}
    </section>
  );
}

export default function Settings() {
  const { mode, prefs, setPrefs, today, update } = useBudget();
  const user = getUser();

  return (
    <>
      <PageTop title="Settings">
        These choices are kept in this browser.
      </PageTop>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Section title="You">
          <label htmlFor="name" className="field-label">
            Name
          </label>
          <input
            id="name"
            autoComplete="name"
            className="field"
            placeholder={user?.full_name || "Your name"}
            value={prefs.name}
            onChange={(e) => setPrefs({ name: e.target.value })}
          />
          <p className="text-muted mt-4">
            {user?.email
              ? `Signed in as ${user.email}. Changing your email or password isn't available yet.`
              : "You're not signed in."}
          </p>
        </Section>
        <Section title="Colors">
          <ThemePicker />
        </Section>
        <Section title="Alerts">
          <Toggle
            label="Remind me when a bill is due soon"
            checked={prefs.billReminders}
            onChange={(billReminders) => setPrefs({ billReminders })}
          />
          <Toggle
            label="Warn me when I go over a limit"
            checked={prefs.limitWarnings}
            onChange={(limitWarnings) => setPrefs({ limitWarnings })}
          />
        </Section>
        <Section title="Your money">
          <div className="flex flex-wrap gap-2">
            <Link to="/cards" className="btn btn-soft">
              Manage cards
            </Link>
            <Link to="/plan" className="btn btn-soft">
              Change budget and limits
            </Link>
          </div>
          <p className="text-muted mt-6 mb-3">
            {mode === "account"
              ? "Start over with an empty budget. You can undo it right after."
              : "Put back the sample cards, purchases, bills and goals."}
          </p>
          <button
            type="button"
            className="btn btn-line"
            onClick={() =>
              mode === "account"
                ? update(emptyBudget, "Budget cleared")
                : update(makeSample(today), "Sample data restored")
            }
          >
            {mode === "account" ? "Clear my budget" : "Restore sample data"}
          </button>
        </Section>
      </div>
    </>
  );
}
