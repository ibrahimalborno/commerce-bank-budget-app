import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router";
import AxiosAPI from "../AxiosAPI";
import { messageFrom, statusOf } from "../lib/apiError";
import { useBudget } from "../lib/budgetContext";
import { getUser, refreshSession, signOut } from "../lib/session";
import Modal from "./Modal";
import PasswordField from "./PasswordField";

type Result = { ok: boolean; text: string } | null;

/** Runs one request at a time, and keeps what to tell the person about it. */
function useRequest() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const run = async (request: () => Promise<string>) => {
    setBusy(true);
    setResult(null);
    try {
      setResult({ ok: true, text: await request() });
    } catch (err) {
      if (statusOf(err) === 401) {
        signOut();
        navigate("/login", { state: { expired: true } });
        return;
      }
      setResult({
        ok: false,
        text: messageFrom(err, "That didn't work. Please try again."),
      });
    } finally {
      setBusy(false);
    }
  };
  return { busy, result, run };
}

function ResultText({ result }: { result: Result }) {
  return (
    <p
      role="status"
      className={`font-semibold ${result ? "mt-3" : ""} ${result?.ok ? "text-brand" : "text-alert"}`}
    >
      {result?.text}
    </p>
  );
}

export function NameForm() {
  const { setPrefs } = useBudget();
  const user = getUser();
  const [name, setName] = useState(user?.full_name ?? "");
  const { busy, result, run } = useRequest();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const { data } = await AxiosAPI.patch<{ token: string }>("/account", {
        name,
      });
      refreshSession(data.token);
      setPrefs({ name: name.trim() });
      return "Name saved.";
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name" className="field-label">
        Name
      </label>
      <div className="flex gap-2">
        <input
          id="name"
          className="field"
          autoComplete="name"
          maxLength={100}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className="btn btn-soft min-h-12" disabled={busy}>
          Save
        </button>
      </div>
      <ResultText result={result} />
      <p className="text-muted mt-4">Signed in as {user?.email}.</p>
    </form>
  );
}

export function PasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const { busy, result, run } = useRequest();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const { data } = await AxiosAPI.put<{ token: string }>(
        "/account/password",
        { currentPassword: current, newPassword: next },
      );
      refreshSession(data.token);
      setCurrent("");
      setNext("");
      return "Password changed. Other devices are signed out.";
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PasswordField
        id="current-password"
        label="Current password"
        autoComplete="current-password"
        value={current}
        onChange={(e) => setCurrent(e.target.value)}
      />
      <PasswordField
        id="new-password"
        label="New password"
        help="At least 8 characters."
        autoComplete="new-password"
        minLength={8}
        value={next}
        onChange={(e) => setNext(e.target.value)}
      />
      <button type="submit" className="btn btn-soft" disabled={busy}>
        {busy ? "Changing…" : "Change password"}
      </button>
      <ResultText result={result} />
    </form>
  );
}

export function DeleteAccount() {
  const { flush } = useBudget();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState("");
  const { busy, result, run } = useRequest();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      await flush(); // So no save is left to run after the account is gone.
      await AxiosAPI.delete("/account", {
        data: { currentPassword: password },
      });
      signOut();
      navigate("/");
      return "";
    });
  };

  return (
    <>
      <button
        type="button"
        className="btn border-alert text-alert hover:bg-alert hover:text-surface border"
        onClick={() => setOpen(true)}
      >
        Delete account
      </button>
      {open && (
        <Modal title="Delete your account?" onClose={() => setOpen(false)}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <p>
              Your account and everything in your budget are deleted right away.
              This can't be undone.
            </p>
            <PasswordField
              id="delete-password"
              label="Your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <ResultText result={result} />
            <button
              type="submit"
              className="btn bg-alert text-surface w-full"
              disabled={busy}
            >
              {busy ? "Deleting…" : "Delete everything"}
            </button>
          </form>
        </Modal>
      )}
    </>
  );
}
