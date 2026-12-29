import { type FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AxiosAPI from "../AxiosAPI";
import AuthShell from "../components/AuthShell";
import PasswordField from "../components/PasswordField";
import { messageFrom, statusOf } from "../lib/apiError";
import { saveSession } from "../lib/session";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { state } = useLocation();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await AxiosAPI.post<{ token: string }>("/auth/login", {
        email,
        password,
      });
      saveSession(data.token, remember);
      navigate("/overview");
    } catch (err) {
      setError(
        statusOf(err) === 401
          ? "That email and password don't match. Check them and try again."
          : messageFrom(
              err,
              "We couldn't log you in just now. Please try again in a moment.",
            ),
      );
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Welcome back">
      {state?.expired && (
        <p className="bg-soft mb-5 rounded-xl px-4 py-3 font-medium">
          You were signed out. Log in to carry on.
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="field-label">
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <label className="flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            className="accent-brand size-5"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Keep me signed in
        </label>
        {error && (
          <p role="alert" className="text-alert font-bold">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="btn btn-brand w-full"
          disabled={loading}
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>
      <p className="mt-6">
        New here?{" "}
        <Link to="/signup" className="text-link">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
