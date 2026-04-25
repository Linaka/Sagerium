import { Archive, Sparkles } from "lucide-react";

interface EmptyStateProps {
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
  kind?: "cabinet" | "spark";
}

export function EmptyState({ title, body, actionLabel, onAction, kind = "cabinet" }: EmptyStateProps) {
  const Icon = kind === "spark" ? Sparkles : Archive;

  return (
    <section className="surface grid gap-4 rounded-lg p-8 text-center">
      <div
        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full"
        style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}
      >
        <Icon aria-hidden="true" />
      </div>
      <div>
        <h2 className="serif-title text-2xl">{title}</h2>
        <p className="muted mx-auto mt-2 max-w-xl">{body}</p>
      </div>
      {actionLabel && onAction ? (
        <button className="btn btn-primary mx-auto" type="button" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </section>
  );
}
