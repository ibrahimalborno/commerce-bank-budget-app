import { type FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AxiosAPI from "../AxiosAPI";
import { messageFrom } from "../lib/apiError";
import { saveSession } from "../lib/session";
import PasswordField from "./PasswordField";

export default function SignUpForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState<string>(location.state?.email ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await AxiosAPI.post<{ token: string }>("/register", {
        name,
        email,
        password,
      });
      saveSession(data.token, true);
      navigate("/overview");
    } catch (err) {
      setError(
        messageFrom(
          err,
          "We couldn't create your account. Please try again in a moment.",
        ),
      );
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="field-label">
          Name
        </label>
        <input
          id="name"
          className="field"
          autoComplete="name"
          maxLength={100}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="email" className="field-label">
          Email address
        </label>
        <input
          id="email"
          type="email"
          className="field"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <PasswordField
        id="password"
        label="Password"
        help="At least 8 characters."
        autoComplete="new-password"
        minLength={8}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && (
        <p role="alert" className="text-alert font-bold">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-brand w-full" disabled={loading}>
        {loading ? "Creating account…" : "Create account"}
      </button>
      <p className="text-muted text-sm">
        By creating an account, you agree to the{" "}
        <Link to="/terms" className="text-link">
          terms
        </Link>{" "}
        and{" "}
        <Link to="/privacy" className="text-link">
          privacy policy
        </Link>
        .
      </p>
      <p>
        Already have an account?{" "}
        <Link to="/login" className="text-link">
          Log in
        </Link>
      </p>
    </form>
  );
}
