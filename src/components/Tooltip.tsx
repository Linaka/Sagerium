import { Info } from "lucide-react";
import { ReactNode, useId } from "react";

interface TooltipProps {
  label: string;
  children: ReactNode;
}

export function Tooltip({ label, children }: TooltipProps) {
  const id = useId();

  return (
    <span className="group relative inline-flex items-center gap-1">
      <span>{children}</span>
      <span
        aria-describedby={id}
        tabIndex={0}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full border"
        style={{ borderColor: "var(--line)", color: "var(--muted)" }}
      >
        <Info aria-hidden="true" size={13} />
      </span>
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute left-0 top-7 z-30 w-64 rounded-lg border p-3 text-xs font-medium opacity-0 shadow-quiet transition-opacity group-focus-within:opacity-100 group-hover:opacity-100"
        style={{
          borderColor: "var(--line)",
          background: "var(--surface-strong)",
          color: "var(--text)"
        }}
      >
        {label}
      </span>
    </span>
  );
}
