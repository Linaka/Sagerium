import { BookmarkCheck, FolderPlus, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { MoodLabel, SavedSignal, Shelf, Signal } from "../types";
import { moodLabels } from "../utils/signal";

interface SaveModalProps {
  signal: Signal;
  shelves: Shelf[];
  existing?: SavedSignal;
  fieldNote: string;
  onClose: () => void;
  onSave: (payload: {
    signalId: string;
    shelfId: string;
    newShelfName?: string;
    fieldNote: string;
    moodLabels: MoodLabel[];
    tags: string[];
  }) => void;
  onRemove?: (signalId: string) => void;
}

export function SaveModal({ signal, shelves, existing, fieldNote, onClose, onSave, onRemove }: SaveModalProps) {
  const firstShelf = shelves[0]?.id ?? "";
  const [shelfId, setShelfId] = useState(existing?.shelfId ?? firstShelf);
  const [newShelfName, setNewShelfName] = useState("");
  const [note, setNote] = useState(existing?.fieldNote || fieldNote || "");
  const [selectedMoods, setSelectedMoods] = useState<MoodLabel[]>(
    existing?.moodLabels.length ? existing.moodLabels : signal.moodLabels
  );

  const canSubmit = useMemo(() => Boolean(shelfId || newShelfName.trim()), [newShelfName, shelfId]);

  function toggleMood(label: MoodLabel) {
    setSelectedMoods((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label]
    );
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }

    onSave({
      signalId: signal.id,
      shelfId,
      newShelfName: newShelfName.trim() || undefined,
      fieldNote: note,
      moodLabels: selectedMoods,
      tags: signal.tags
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="save-modal-title"
    >
      <button
        className="absolute inset-0 cursor-default bg-black/45"
        type="button"
        aria-label="Close save modal"
        onClick={onClose}
      />
      <form
        className="surface relative my-8 grid w-full max-w-2xl gap-5 rounded-lg p-5 sm:p-6"
        onSubmit={handleSubmit}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Save this Signal</p>
            <h2 id="save-modal-title" className="serif-title mt-1 text-3xl">
              Why did this catch you?
            </h2>
            <p className="muted mt-2 text-sm">{signal.title}</p>
          </div>
          <button className="btn btn-secondary btn-icon" type="button" aria-label="Close" onClick={onClose}>
            <X aria-hidden="true" size={18} />
          </button>
        </div>

        <label className="grid gap-2 text-sm font-bold">
          Shelf
          <select className="input" value={shelfId} onChange={(event) => setShelfId(event.target.value)}>
            {shelves.map((shelf) => (
              <option key={shelf.id} value={shelf.id}>
                {shelf.name}
              </option>
            ))}
            <option value="">Create a new Shelf below</option>
          </select>
        </label>

        <label className="grid gap-2 text-sm font-bold">
          New Shelf
          <span className="relative">
            <FolderPlus aria-hidden="true" className="absolute left-3 top-3" size={18} />
            <input
              className="input pl-10"
              value={newShelfName}
              onChange={(event) => setNewShelfName(event.target.value)}
              placeholder="Materials and textures"
            />
          </span>
        </label>

        <label className="grid gap-2 text-sm font-bold">
          Field Note
          <textarea
            className="input min-h-32 resize-y"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="What detail, feeling or future use is worth saving?"
          />
        </label>

        <fieldset className="grid gap-2">
          <legend className="text-sm font-bold">Mood labels</legend>
          <div className="flex flex-wrap gap-2">
            {moodLabels.map((label) => {
              const active = selectedMoods.includes(label);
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

        <div className="flex flex-wrap items-center justify-between gap-3">
          {existing && onRemove ? (
            <button className="btn btn-ghost" type="button" onClick={() => onRemove(signal.id)}>
              Remove from Cabinet
            </button>
          ) : (
            <span className="muted text-sm">Saved locally on this device.</span>
          )}
          <button className="btn btn-primary" type="submit" disabled={!canSubmit}>
            <BookmarkCheck aria-hidden="true" size={18} />
            {existing ? "Update Shelf" : "Save to Cabinet"}
          </button>
        </div>
      </form>
    </div>
  );
}
