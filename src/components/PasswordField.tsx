import { type InputHTMLAttributes, useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

interface PasswordFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  help?: string;
}

export default function PasswordField({
  id,
  label,
  help,
  ...input
}: PasswordFieldProps) {
  const [shown, setShown] = useState(false);
  const Icon = shown ? LuEyeOff : LuEye;
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={shown ? "text" : "password"}
          required
          aria-describedby={help && `${id}-help`}
          className="field pr-12"
          {...input}
        />
        <button
          type="button"
          className="icon-btn text-muted absolute top-0.5 right-0.5"
          aria-label="Show password"
          aria-pressed={shown}
          onClick={() => setShown(!shown)}
        >
          <Icon size={20} aria-hidden />
        </button>
      </div>
      {help && (
        <p id={`${id}-help`} className="text-muted mt-1.5 text-sm">
          {help}
        </p>
      )}
    </div>
  );
}
