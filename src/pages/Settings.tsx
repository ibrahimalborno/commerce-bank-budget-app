import { type FormEvent, type ReactNode, useState } from "react";
import PageTop from "../components/PageTop";
import { getUser } from "../lib/session";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-ink border-t-2 pt-5">
      <h2 className="mb-6 text-3xl">{title}</h2>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

function Toggle({ label, on }: { label: string; on?: boolean }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-4 text-lg font-bold">
      {label}
      <input
        type="checkbox"
        role="switch"
        defaultChecked={on}
        className="peer sr-only"
      />
      <span className="peer-checked:bg-signal-deep peer-focus-visible:outline-signal-deep h-8 w-14 rounded-full bg-[#8a8296] p-1 outline-offset-3 transition-colors peer-focus-visible:outline-3 after:block after:size-6 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-6" />
    </label>
  );
}

export default function Settings() {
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
      <PageTop title="Make it yours." />
      <div className="slab paper flex-1">
        <form
          onSubmit={handleSubmit}
          className="wrap pt-12 pb-32 lg:pt-16 lg:pb-24"
        >
          <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
            <Section title="You">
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
                  className="file:bg-ink w-full file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-full file:border-0 file:px-5 file:font-bold file:text-white"
                />
                <p id="avatar-help" className="text-stone mt-1.5 text-sm">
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
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-5">
            <button type="submit" className="btn btn-ink">
              Save changes
            </button>
            {submitted && (
              <p role="status" className="font-bold">
                Not saved. Saving settings isn't available yet.
              </p>
            )}
          </div>
        </form>
      </div>
    </>
  );
}
