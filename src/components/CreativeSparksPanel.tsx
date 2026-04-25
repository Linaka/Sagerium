import { RefreshCcw, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Signal } from "../types";
import { buildGeneratedSpark } from "../utils/signal";

interface CreativeSparksPanelProps {
  signal: Signal;
  saved: boolean;
}

export function CreativeSparksPanel({ signal, saved }: CreativeSparksPanelProps) {
  const [extraCount, setExtraCount] = useState(0);
  const sparks = useMemo(() => {
    const generated = Array.from({ length: extraCount }, (_, index) =>
      buildGeneratedSpark(signal, signal.creativeSparks.length + index)
    );
    return [...signal.creativeSparks, ...generated];
  }, [extraCount, signal]);

  return (
    <section className="surface grid gap-4 rounded-lg p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span
            className="mt-1 flex h-10 w-10 items-center justify-center rounded-lg"
            style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}
          >
            <Sparkles aria-hidden="true" size={19} />
          </span>
          <div>
            <h2 className="serif-title text-2xl">Creative Sparks</h2>
            <p className="muted text-sm">
              Small prompts drawn from this {saved ? "saved" : "viewed"} Signal.
            </p>
          </div>
        </div>
        <button type="button" className="btn btn-secondary" onClick={() => setExtraCount((count) => count + 1)}>
          <RefreshCcw aria-hidden="true" size={17} />
          Generate spark
        </button>
      </div>
      <ul className="grid gap-3">
        {sparks.map((spark, index) => (
          <li
            key={`${spark}-${index}`}
            className="rounded-lg border p-4"
            style={{ borderColor: "var(--line)", background: "var(--surface-strong)" }}
          >
            <span className="eyebrow">Spark {index + 1}</span>
            <p className="mt-1 font-semibold">{spark}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
