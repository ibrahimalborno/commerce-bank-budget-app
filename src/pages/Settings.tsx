import type { ReactNode } from "react";
import { Link } from "react-router";
import {
  DeleteAccount,
  NameForm,
  PasswordForm,
} from "../components/AccountSettings";
import PageTop from "../components/PageTop";
import ThemePicker from "../components/ThemePicker";
import { emptyBudget } from "../data/budget";
import { makeSample } from "../data/sample";
import { useBudget } from "../lib/budgetContext";
import { downloadEverything, downloadPurchases } from "../lib/exportData";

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
  const budget = useBudget();
  const { mode, prefs, setPrefs, today, update } = budget;
  const hasAccount = mode === "account";

  return (
    <>
      <PageTop title="Settings" />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <div className="grid gap-4">
          <Section title="You">
            {hasAccount ? (
              <NameForm />
            ) : (
              <>
                <label htmlFor="name" className="field-label">
                  Name
                </label>
                <input
                  id="name"
                  autoComplete="name"
                  className="field"
                  placeholder="Your name"
                  value={prefs.name}
                  onChange={(e) => setPrefs({ name: e.target.value })}
                />
                <p className="text-muted mt-4">
                  You're trying the demo.{" "}
                  <Link to="/signup" className="text-link">
                    Create an account
                  </Link>{" "}
                  to keep a budget of your own.
                </p>
              </>
            )}
          </Section>
          {hasAccount && (
            <Section title="Password">
              <PasswordForm />
            </Section>
          )}
          <Section title="Your data">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-soft"
                onClick={() => downloadPurchases(budget, today)}
              >
                Download purchases
              </button>
              <button
                type="button"
                className="btn btn-soft"
                onClick={() => downloadEverything(budget, today)}
              >
                Download everything
              </button>
            </div>
            <p className="text-muted mt-3 text-sm">
              Purchases are a CSV file, which opens in Excel or Google Sheets.
              Everything is a JSON file.
            </p>
            <div className="border-line mt-6 border-t pt-5">
              <p className="text-muted mb-3">
                {hasAccount
                  ? "Start over with an empty budget. You can undo it right after."
                  : "Put back the sample cards, purchases, bills and goals."}
              </p>
              <button
                type="button"
                className="btn btn-line"
                onClick={() =>
                  hasAccount
                    ? update(emptyBudget, "Budget cleared")
                    : update(makeSample(today), "Sample data restored")
                }
              >
                {hasAccount ? "Clear my budget" : "Restore sample data"}
              </button>
            </div>
          </Section>
        </div>
        <div className="grid gap-4">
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
            <p className="text-muted mt-3 text-sm">
              Alerts show under the bell. These and your colors are kept in this
              browser.
            </p>
          </Section>
          {hasAccount && (
            <Section title="Delete account">
              <p className="text-muted mb-4">
                This removes your account and your budget for good.
              </p>
              <DeleteAccount />
            </Section>
          )}
        </div>
      </div>
    </>
  );
}
