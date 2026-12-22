import {
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
  useState,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AxiosAPI from "../AxiosAPI";
import { states } from "../data/states";
import { saveSession } from "../lib/session";

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label: string;
}

function Field({ label, className = "", ...input }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={input.name} className="field-label">
        {label}
      </label>
      <input id={input.name} className="field" {...input} />
    </div>
  );
}

export default function SignUpForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: (location.state?.email as string) ?? "",
    password: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    zip: "",
    terms: false,
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await AxiosAPI.post<{ token: string }>(
        "/register",
        formData,
      );
      saveSession(data.token, true);
      navigate("/dashboard");
    } catch (err) {
      console.error("Registration failed:", err);
      setError(
        "We couldn't create your account. Please try again in a moment.",
      );
      setLoading(false);
    }
  };

  const bind = (name: Exclude<keyof typeof formData, "terms">) => ({
    name,
    value: formData[name],
    onChange: handleChange,
  });

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-2xl bg-white p-6 sm:p-9"
    >
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-xl font-bold">About you</legend>
        <Field
          {...bind("name")}
          label="Full name"
          autoComplete="name"
          required
          className="sm:col-span-2"
        />
        <Field
          {...bind("email")}
          label="Email address"
          type="email"
          autoComplete="email"
          required
          className="sm:col-span-2"
        />
        <Field
          {...bind("password")}
          label="Password"
          type="password"
          autoComplete="new-password"
          required
        />
        <Field
          {...bind("phone")}
          label="Phone number"
          type="tel"
          autoComplete="tel"
          required
        />
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-6">
        <legend className="mb-4 text-xl font-bold">Address</legend>
        <Field
          {...bind("address1")}
          label="Address line 1"
          autoComplete="address-line1"
          required
          className="sm:col-span-6"
        />
        <Field
          {...bind("address2")}
          label="Address line 2 (optional)"
          autoComplete="address-line2"
          className="sm:col-span-6"
        />
        <Field
          {...bind("city")}
          label="City"
          autoComplete="address-level2"
          required
          className="sm:col-span-2"
        />
        <div className="sm:col-span-2">
          <label htmlFor="state" className="field-label">
            State
          </label>
          <select
            id="state"
            {...bind("state")}
            autoComplete="address-level1"
            required
            className="field"
          >
            <option value="">Choose</option>
            {states.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <Field
          {...bind("zip")}
          label="ZIP code"
          autoComplete="postal-code"
          inputMode="numeric"
          required
          className="sm:col-span-2"
        />
      </fieldset>

      <div className="space-y-5">
        <label className="flex min-h-11 items-center gap-3">
          <input
            type="checkbox"
            required
            className="check"
            checked={formData.terms}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, terms: e.target.checked }))
            }
          />
          I agree to the Terms of Service
        </label>
        {error && (
          <p role="alert" className="text-bad font-semibold">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-ink w-full" disabled={loading}>
          {loading ? "Creating account…" : "Create account"}
        </button>
        <p className="text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-link">
            Log in
          </Link>
        </p>
      </div>
    </form>
  );
}
