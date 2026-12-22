import { LuCheck, LuPlus } from "react-icons/lu";
import { splurges } from "../data/budget";
import { dollars } from "../lib/format";

interface SplurgesProps {
  selected: string[];
  onChange: (selected: string[]) => void;
}

/** Try a purchase against the budget before making it. */
export default function Splurges({ selected, onChange }: SplurgesProps) {
  return (
    <fieldset>
      <legend className="mb-3 font-bold">Try a splurge</legend>
      <div className="flex flex-wrap gap-2">
        {splurges.map((s) => {
          const on = selected.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={on}
              onClick={() =>
                onChange(
                  on
                    ? selected.filter((id) => id !== s.id)
                    : [...selected, s.id],
                )
              }
              className={`chip ${on ? "bg-coral border-coral text-ink" : "hover:bg-ink-2"}`}
            >
              {on ? <LuCheck aria-hidden /> : <LuPlus aria-hidden />}
              {s.label}
              <span className="meta">{dollars(s.price)}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
