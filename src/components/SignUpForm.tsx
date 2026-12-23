import {
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
  useState,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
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
  const [step, setStep] = useState(1);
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
    if (step === 1) {
      setError("");
      setStep(2);
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { data } = await AxiosAPI.post<{ token: string }>(
        "/register",
        formData,
      );
      saveSession(data.token, true);
      navigate("/overview");
    } catch (err) {
      console.error("Registration failed:", err);
      const taken = isAxiosError(err) && err.response?.status === 409;
      if (taken) setStep(1);
      setError(
        taken
          ? "There's already an account with that email. Log in instead."
          : "We couldn't create your account. Please try again in a moment.",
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
    <form onSubmit={handleSubmit}>
      <p aria-live="polite" className="text-muted mb-5 font-bold">
        Step {step} of 2: {step === 1 ? "you" : "your address"}
      </p>
      {step === 1 ? (
        <div key="you" className="space-y-5">
          <Field
            {...bind("name")}
            label="Full name"
            autoComplete="name"
            required
          />
          <Field
            {...bind("email")}
            label="Email address"
            type="email"
            autoComplete="email"
            required
          />
          <Field
            {...bind("password")}
            label="Password (8 characters or more)"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
          />
          <Field
            {...bind("phone")}
            label="Phone number"
            type="tel"
            autoComplete="tel"
            required
          />
          {error && (
            <p role="alert" className="text-alert font-bold">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-brand w-full">
            Next
          </button>
        </div>
      ) : (
        <div key="address" className="space-y-5">
          <Field
            {...bind("address1")}
            label="Address line 1"
            autoComplete="address-line1"
            autoFocus
            required
          />
          <Field
            {...bind("address2")}
            label="Address line 2 (optional)"
            autoComplete="address-line2"
          />
          <Field
            {...bind("city")}
            label="City"
            autoComplete="address-level2"
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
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
            />
          </div>
          <label className="flex min-h-11 items-center gap-3">
            <input
              type="checkbox"
              required
              className="accent-brand size-5"
              checked={formData.terms}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, terms: e.target.checked }))
              }
            />
            I agree to the Terms of Service
          </label>
          {error && (
            <p role="alert" className="text-alert font-bold">
              {error}
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              className="btn btn-line"
              onClick={() => setStep(1)}
            >
              Back
            </button>
            <button
              type="submit"
              className="btn btn-brand flex-1"
              disabled={loading}
            >
              {loading ? "Creating account…" : "Create account"}
            </button>
          </div>
        </div>
      )}
      <p className="mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-link">
          Log in
        </Link>
      </p>
    </form>
  );
}
