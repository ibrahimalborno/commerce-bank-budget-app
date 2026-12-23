import { type Theme, themes, useBudget } from "../lib/budgetContext";

export default function ThemePicker() {
  const { prefs, setPrefs } = useBudget();
  return (
    <div role="group" aria-label="Colors" className="grid grid-cols-3 gap-2">
      {(Object.keys(themes) as Theme[]).map((key) => (
        <button
          key={key}
          type="button"
          aria-pressed={prefs.theme === key}
          onClick={() => setPrefs({ theme: key })}
          className="border-line aria-pressed:border-brand hover:bg-soft rounded-2xl border-2 p-2 text-sm font-semibold"
        >
          <span
            aria-hidden
            className="mb-1.5 flex h-9 overflow-hidden rounded-xl"
          >
            {themes[key].colors.map((c) => (
              <span key={c} className="flex-1" style={{ background: c }} />
            ))}
          </span>
          {themes[key].label}
        </button>
      ))}
    </div>
  );
}
