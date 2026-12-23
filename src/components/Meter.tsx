interface MeterProps {
  label: string;
  value: number;
  max: number;
  color?: string;
}

export default function Meter({ label, value, max, color }: MeterProps) {
  const ratio = max > 0 ? Math.min(1, value / max) : value > 0 ? 1 : 0;
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(ratio * 100)}
      className="bg-line h-2.5 overflow-hidden rounded-full"
    >
      <div
        className="h-full rounded-full transition-[width]"
        style={{
          width: `${ratio * 100}%`,
          background: color ?? "var(--color-brand)",
        }}
      />
    </div>
  );
}
