import { Archive, BookOpen, Check, Leaf, Sparkles, Telescope } from "lucide-react";
import { MoodNeed, Stream } from "../types";
import { streams } from "../utils/signal";
import { MoodFilter } from "./MoodFilter";
import { Tooltip } from "./Tooltip";

interface OnboardingProps {
  selectedMoods: MoodNeed[];
  favouriteStreams: Stream[];
  onToggleMood: (mood: MoodNeed) => void;
  onToggleStream: (stream: Stream) => void;
  onComplete: () => void;
}

export function Onboarding({
  selectedMoods,
  favouriteStreams,
  onToggleMood,
  onToggleStream,
  onComplete
}: OnboardingProps) {
  return (
    <main className="app-shell min-h-screen px-4 py-6 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-6">
        <section className="surface grid overflow-hidden rounded-lg lg:grid-cols-[0.9fr_1.1fr]">
          <div className="image-treatment min-h-80">
            <img
              src="https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=1400&q=82"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid content-center gap-6 p-6 sm:p-10">
            <div className="flex items-center gap-3">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-lg"
                style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}
              >
                <Telescope aria-hidden="true" />
              </span>
              <span>
                <span className="serif-title block text-3xl">Sagerium</span>
                <span className="muted text-sm font-bold">A private observatory for hopeful Signals.</span>
              </span>
            </div>
            <div>
              <p className="eyebrow">A deliberate antidote to doomscrolling</p>
              <h1 className="serif-title mt-3 max-w-3xl text-4xl leading-tight sm:text-6xl">
                Today, people are still making beautiful things.
              </h1>
              <p className="muted mt-5 max-w-2xl text-lg leading-8">
                Open a calmer page: credible good news, visual inspiration, creative process,
                thoughtful ideas and small prompts that make you want to make something.
              </p>
            </div>
            <button className="btn btn-primary w-fit" type="button" onClick={onComplete}>
              <BookOpen aria-hidden="true" size={18} />
              Open the Daily Opening
            </button>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Leaf,
              title: "Signals",
              body: "Stories and discoveries with visible sources, gentle pacing and no infinite scroll."
            },
            {
              icon: Archive,
              title: "Shelves",
              body: "Save what catches you into local collections inside The Cabinet."
            },
            {
              icon: Sparkles,
              title: "Field Notes",
              body: "Add reflections and creative sparks so inspiration becomes something usable."
            }
          ].map(({ icon: Icon, title, body }) => (
            <article className="surface rounded-lg p-5" key={title}>
              <Icon aria-hidden="true" style={{ color: "var(--accent-strong)" }} />
              <h2 className="serif-title mt-4 text-2xl">
                <Tooltip label={`${title} is part of Sagerium's local-first language for noticing and saving.`}>
                  {title}
                </Tooltip>
              </h2>
              <p className="muted mt-2">{body}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <MoodFilter selected={selectedMoods} onToggle={onToggleMood} />
          <div className="surface grid gap-4 rounded-lg p-5">
            <div>
              <p className="eyebrow">Favourite streams</p>
              <h2 className="serif-title text-2xl">Choose the doors you open most.</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {streams.map((stream) => {
                const active = favouriteStreams.includes(stream);
                return (
                  <button
                    key={stream}
                    className={`chip ${active ? "chip-active" : ""}`}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggleStream(stream)}
                  >
                    {active ? <Check aria-hidden="true" size={14} /> : null}
                    {stream}
                  </button>
                );
              })}
            </div>
            <button className="btn btn-primary w-fit" type="button" onClick={onComplete}>
              Begin quietly
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
