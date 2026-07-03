type Props = { index: string; label: string };

export function SectionLabel({ index, label }: Props) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="font-mono text-[11px] tabular-nums" style={{ color: "#475569" }}>
        {index}
      </span>
      <span className="block h-px w-7" style={{ backgroundColor: "#475569", opacity: 0.45 }} />
      <span
        className="text-[11px] font-semibold uppercase"
        style={{ color: "#475569", letterSpacing: "0.16em" }}
      >
        {label}
      </span>
    </div>
  );
}
