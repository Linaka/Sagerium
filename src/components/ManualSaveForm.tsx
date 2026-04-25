import { FormEvent, useState } from "react";
import { Link, Plus } from "lucide-react";
import { ManualSignalDraft, MoodLabel, Shelf, Stream } from "../types";
import { moodLabels, streams } from "../utils/signal";

interface ManualSaveFormProps {
  shelves: Shelf[];
  onSubmit: (draft: ManualSignalDraft) => void;
}

function createEmptyDraft(defaultShelf: string): ManualSignalDraft {
  return {
    url: "",
    title: "",
    source: "",
    category: "",
    stream: "Beautiful Things",
    imageUrl: "",
    tags: "",
    notes: "",
    shelfId: defaultShelf,
    moodLabels: ["beautiful", "inspiring"]
  };
}

export function ManualSaveForm({ shelves, onSubmit }: ManualSaveFormProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ManualSignalDraft>(() => createEmptyDraft(shelves[0]?.id ?? ""));

  function update<K extends keyof ManualSignalDraft>(key: K, value: ManualSignalDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function toggleMood(label: MoodLabel) {
    setDraft((current) => ({
      ...current,
      moodLabels: current.moodLabels.includes(label)
        ? current.moodLabels.filter((item) => item !== label)
        : [...current.moodLabels, label]
    }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit(draft);
    setDraft(createEmptyDraft(shelves[0]?.id ?? ""));
    setOpen(false);
  }

  return (
    <section className="surface grid gap-4 rounded-lg p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Manual saving</p>
          <h2 className="serif-title text-2xl">Add your own discovery</h2>
          <p className="muted text-sm">A link, image, note and Shelf saved locally in The Cabinet.</p>
        </div>
        <button className="btn btn-secondary" type="button" onClick={() => setOpen((value) => !value)}>
          <Plus aria-hidden="true" size={18} />
          {open ? "Close form" : "Add link"}
        </button>
      </div>

      {open ? (
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold">
              URL
              <span className="relative">
                <Link aria-hidden="true" className="absolute left-3 top-3" size={18} />
                <input
                  className="input pl-10"
                  type="url"
                  required
                  value={draft.url}
                  onChange={(event) => update("url", event.target.value)}
                  placeholder="https://..."
                />
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Title
              <input
                className="input"
                required
                value={draft.title}
                onChange={(event) => update("title", event.target.value)}
                placeholder="A beautiful signal from the noise"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Source
              <input
                className="input"
                required
                value={draft.source}
                onChange={(event) => update("source", event.target.value)}
                placeholder="Magazine, studio, archive..."
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Category
              <input
                className="input"
                required
                value={draft.category}
                onChange={(event) => update("category", event.target.value)}
                placeholder="Architecture, craft, invention..."
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Stream
              <select
                className="input"
                value={draft.stream}
                onChange={(event) => update("stream", event.target.value as Stream)}
              >
                {streams.map((stream) => (
                  <option key={stream} value={stream}>
                    {stream}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Shelf
              <select className="input" value={draft.shelfId} onChange={(event) => update("shelfId", event.target.value)}>
                {shelves.map((shelf) => (
                  <option key={shelf.id} value={shelf.id}>
                    {shelf.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="grid gap-2 text-sm font-bold">
            Image URL
            <input
              className="input"
              type="url"
              value={draft.imageUrl}
              onChange={(event) => update("imageUrl", event.target.value)}
              placeholder="Optional image URL"
            />
          </label>

          <label className="grid gap-2 text-sm font-bold">
            Tags
            <input
              className="input"
              value={draft.tags}
              onChange={(event) => update("tags", event.target.value)}
              placeholder="materials, garden, colour"
            />
          </label>

          <label className="grid gap-2 text-sm font-bold">
            Notes
            <textarea
              className="input min-h-28 resize-y"
              value={draft.notes}
              onChange={(event) => update("notes", event.target.value)}
              placeholder="Why did this catch you?"
            />
          </label>

          <fieldset className="grid gap-2">
            <legend className="text-sm font-bold">Mood labels</legend>
            <div className="flex flex-wrap gap-2">
              {moodLabels.map((label) => {
                const active = draft.moodLabels.includes(label);
                return (
                  <button
                    key={label}
                    type="button"
                    className={`chip ${active ? "chip-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => toggleMood(label)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <button className="btn btn-primary justify-self-start" type="submit">
            Save to Cabinet
          </button>
        </form>
      ) : null}
    </section>
  );
}
