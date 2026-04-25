import { Leaf, WandSparkles } from "lucide-react";
import { MoodNeed } from "../types";
import { moodNeeds } from "../utils/signal";

interface MoodFilterProps {
  selected: MoodNeed[];
  onToggle: (mood: MoodNeed) => void;
  compact?: boolean;
}

export function MoodFilter({ selected, onToggle, compact = false }: MoodFilterProps) {
  return (
    <section className={compact ? "grid gap-3" : "surface grid gap-4 rounded-lg p-5"}>
      <div className="flex items-center gap-2">
        {compact ? <WandSparkles aria-hidden="true" size={18} /> : <Leaf aria-hidden="true" size={20} />}
        <div>
          <h2 className="text-sm font-extrabold">What do you need?</h2>
          {!compact ? <p className="muted text-sm">Let the feed answer the mood, not the algorithm.</p> : null}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {moodNeeds.map((mood) => {
          const active = selected.includes(mood);
          return (
            <button
              key={mood}
              type="button"
              className={`chip ${active ? "chip-active" : ""}`}
              aria-pressed={active}
              onClick={() => onToggle(mood)}
            >
              {active ? "Selected" : "Need"}
              <span>{mood}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
