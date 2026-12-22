import { type FormEvent, type ReactNode, useState } from "react";
import PageHeader from "../components/PageHeader";
import { getUser } from "../lib/session";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-line grid gap-4 border-b py-7 first:pt-0 md:grid-cols-[12rem_minmax(0,1fr)]">
      <h2 className="text-xl">{title}</h2>
      <div className="max-w-lg space-y-4">{children}</div>
    </section>
  );
}

function Toggle({ label, on }: { label: string; on?: boolean }) {
  return (
    <label className="flex min-h-11 items-center justify-between gap-4 font-semibold">
      {label}
      <input type="checkbox" defaultChecked={on} className="check" />
    </label>
  );
}

export default function SettingsPage() {
  const [submitted, setSubmitted] = useState(false);
  const user = getUser();

  // There is no settings route on the backend yet, so say so instead of
  // looking like the changes were kept.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader title="Settings" />
      <form onSubmit={handleSubmit} className="panel">
        <Section title="Profile">
          <div>
            <label htmlFor="full-name" className="field-label">
              Full name
            </label>
            <input
              id="full-name"
              autoComplete="name"
              className="field"
              defaultValue={user?.full_name}
            />
          </div>
          <div>
            <label htmlFor="email" className="field-label">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="field"
              defaultValue={user?.email}
            />
          </div>
          <div>
            <label htmlFor="avatar" className="field-label">
              Profile photo
            </label>
            <input
              id="avatar"
              type="file"
              accept="image/png,image/jpeg"
              aria-describedby="avatar-help"
              className="file:border-line hover:file:bg-ground w-full file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-lg file:border file:bg-white file:px-4 file:font-semibold"
            />
            <p id="avatar-help" className="text-body mt-1.5 text-sm">
              Optional. JPG or PNG, 2 MB at most.
            </p>
          </div>
        </Section>
        <Section title="Password">
          <div>
            <label htmlFor="current-password" className="field-label">
              Current password
            </label>
            <input
              id="current-password"
              type="password"
              autoComplete="current-password"
              className="field"
            />
          </div>
          <div>
            <label htmlFor="new-password" className="field-label">
              New password
            </label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              className="field"
            />
          </div>
        </Section>
        <Section title="Notifications">
          <Toggle label="Email notifications" on />
          <Toggle label="SMS alerts" />
        </Section>
        <Section title="Privacy">
          <Toggle label="Public profile" on />
          <Toggle label="Show online status" />
        </Section>
        <div className="flex flex-wrap items-center justify-end gap-4 pt-5">
          {submitted && (
            <p role="status" className="text-warn font-semibold">
              Not saved. Saving settings isn't available yet.
            </p>
          )}
          <button type="submit" className="btn btn-ink">
            Save changes
          </button>
        </div>
      </form>
    </>
  );
}
