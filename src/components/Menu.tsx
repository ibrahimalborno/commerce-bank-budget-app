import { type ReactNode, useEffect, useRef, useState } from "react";

interface MenuProps {
  label: string;
  icon: ReactNode;
  children: (close: () => void) => ReactNode;
}

/** An icon button that opens a panel under it. */
export default function Menu({ label, icon, children }: MenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="sm:relative">
      <button
        ref={button}
        type="button"
        aria-label={label}
        title={label}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="icon-btn aria-expanded:bg-soft"
      >
        {icon}
      </button>
      {open && (
        <div className="bg-surface border-line absolute inset-x-3 top-full z-30 mt-1 rounded-3xl border p-5 shadow-xl sm:inset-x-auto sm:right-0 sm:w-80">
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}
