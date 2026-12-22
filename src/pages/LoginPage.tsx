import { isAxiosError } from "axios";
import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AxiosAPI from "../AxiosAPI";
import { saveSession } from "../lib/session";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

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
      navigate("/dashboard");
    } catch (err) {
      setError(
        isAxiosError(err) && err.response?.status === 401
          ? "That email and password don't match. Check them and try again."
          : "We couldn't log you in just now. Please try again in a moment.",
      );
      setLoading(false);
    }
  };

  return (
    <div className="bg-mint grid flex-1 place-items-center px-5 py-14">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-9">
        <h1 className="text-3xl">Log in</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
          <div>
            <label htmlFor="password" className="field-label">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              className="field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <label className="flex min-h-11 items-center gap-3">
            <input
              type="checkbox"
              className="check"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>
          {error && (
            <p role="alert" className="text-bad font-semibold">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="btn btn-ink w-full"
            disabled={loading}
          >
            {loading ? "Logging in…" : "Log in"}
          </button>
        </form>
        <p className="mt-6 text-center">
          New here?{" "}
          <Link to="/signup" className="text-link">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
