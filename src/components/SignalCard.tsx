import { Bookmark, BookmarkCheck, ExternalLink, Eye, Gem, Sparkles } from "lucide-react";
import { Signal } from "../types";
import { formatDate } from "../utils/signal";

interface SignalCardProps {
  signal: Signal;
  saved: boolean;
  read: boolean;
  onOpen: (signal: Signal) => void;
  onSave: (signal: Signal) => void;
  density?: "generous" | "compact";
  featured?: boolean;
}

export function SignalCard({
  signal,
  saved,
  read,
  onOpen,
  onSave,
  density = "generous",
  featured = false
}: SignalCardProps) {
  const isCompact = density === "compact";

  return (
    <article
      className={`surface group overflow-hidden rounded-lg transition-transform duration-200 hover:-translate-y-1 ${
        featured ? "grid lg:grid-cols-[1.15fr_0.85fr]" : "flex h-full flex-col"
      }`}
    >
      <button type="button" className="block text-left" onClick={() => onOpen(signal)}>
        <div
          className={`image-treatment overflow-hidden ${featured ? "h-72 lg:h-full" : isCompact ? "h-40" : "h-52"}`}
        >
          {signal.imageUrl ? (
            <img
              src={signal.imageUrl}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              loading={featured ? "eager" : "lazy"}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center muted">
              <Sparkles aria-hidden="true" />
            </div>
          )}
        </div>
      </button>
      <div className={`grid flex-1 gap-4 ${featured ? "p-6 lg:p-8" : isCompact ? "p-4" : "p-5"}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip chip-active">{signal.stream}</span>
          <span className="chip">{signal.category}</span>
          {signal.specimen ? (
            <span className="chip" aria-label="Specimen: especially beautiful or rare discovery">
              <Gem aria-hidden="true" size={14} />
              Specimen
            </span>
          ) : null}
          <span className="chip" aria-label={read ? "Read Signal" : "Unread Signal"}>
            <Eye aria-hidden="true" size={14} />
            {read ? "Read" : "Unread"}
          </span>
        </div>

        <button type="button" className="text-left" onClick={() => onOpen(signal)}>
          <h3 className={`serif-title ${featured ? "text-3xl sm:text-4xl" : "text-xl"}`}>{signal.title}</h3>
          <p className={`muted mt-2 ${featured ? "text-base" : "text-sm"}`}>{signal.subtitle}</p>
        </button>

        <div className="flex flex-wrap gap-2">
          {signal.moodLabels.slice(0, featured ? 5 : 3).map((label) => (
            <span className="chip" key={label}>
              {label}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: "var(--line)" }}>
          <div className="text-sm">
            <p className="font-bold">{signal.source}</p>
            <p className="subtle">
              {formatDate(signal.date)} · {signal.readingTime}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              className="btn btn-secondary btn-icon"
              href={signal.sourceUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open source for ${signal.title}`}
              onClick={(event) => event.stopPropagation()}
            >
              <ExternalLink aria-hidden="true" size={17} />
            </a>
            <button
              type="button"
              className={`btn ${saved ? "btn-primary" : "btn-secondary"}`}
              aria-pressed={saved}
              onClick={() => onSave(signal)}
            >
              {saved ? <BookmarkCheck aria-hidden="true" size={17} /> : <Bookmark aria-hidden="true" size={17} />}
              {saved ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
