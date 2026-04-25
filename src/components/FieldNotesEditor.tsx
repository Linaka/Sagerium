import { NotebookPen } from "lucide-react";

interface FieldNotesEditorProps {
  value: string;
  onChange: (value: string) => void;
  compact?: boolean;
}

const prompts = [
  "Why did this catch you?",
  "What could this become?",
  "What detail matters here?",
  "What does this remind you of?",
  "How could this influence something you are making?",
  "What would the manga version of this look like?",
  "What material, colour, feeling or structure is worth saving?"
];

export function FieldNotesEditor({ value, onChange, compact = false }: FieldNotesEditorProps) {
  return (
    <section className={compact ? "grid gap-3" : "surface grid gap-4 rounded-lg p-5"}>
      <div className="flex items-start gap-3">
        <span
          className="mt-1 flex h-10 w-10 items-center justify-center rounded-lg"
          style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}
        >
          <NotebookPen aria-hidden="true" size={19} />
        </span>
        <div>
          <h2 className="serif-title text-2xl">Field Notes</h2>
          <p className="muted text-sm">Short reflections saved locally with this Signal.</p>
        </div>
      </div>
      <label className="grid gap-2 text-sm font-bold">
        Why did this catch you?
        <textarea
          className="input min-h-36 resize-y leading-relaxed"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="A detail, a material, a thought, a possible future..."
        />
      </label>
      <div className="flex flex-wrap gap-2" aria-label="Field Note prompts">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            className="chip"
            onClick={() => onChange(value ? `${value}\n${prompt} ` : `${prompt} `)}
          >
            {prompt}
          </button>
        ))}
      </div>
    </section>
  );
}
