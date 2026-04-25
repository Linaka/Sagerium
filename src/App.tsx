import anime from "animejs/lib/anime.es.js";
import {
  Archive,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  Check,
  ExternalLink,
  EyeOff,
  Filter,
  FolderOpen,
  Gem,
  Leaf,
  Moon,
  Palette,
  RefreshCcw,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Telescope
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { CreativeSparksPanel } from "./components/CreativeSparksPanel";
import { EmptyState } from "./components/EmptyState";
import { FieldNotesEditor } from "./components/FieldNotesEditor";
import { ManualSaveForm } from "./components/ManualSaveForm";
import { MoodFilter } from "./components/MoodFilter";
import { Navigation } from "./components/Navigation";
import { Onboarding } from "./components/Onboarding";
import { SaveModal } from "./components/SaveModal";
import { SignalCard } from "./components/SignalCard";
import { Tooltip } from "./components/Tooltip";
import { defaultPreferences, defaultShelves, mockSignals } from "./data/mockSignals";
import { useLocalStorage } from "./hooks/useLocalStorage";
import {
  ManualSignalDraft,
  MoodLabel,
  MoodNeed,
  Preferences,
  SavedSignal,
  Shelf,
  Signal,
  Stream,
  View
} from "./types";
import {
  buildGeneratedSpark,
  formatDate,
  makeManualSignalId,
  moodLabels,
  signalMatchesMood,
  streams
} from "./utils/signal";

interface SearchFilters {
  query: string;
  stream: "All" | Stream;
  shelfId: "All" | string;
  moodLabel: "All" | MoodLabel;
  source: string;
  tag: string;
  savedStatus: "all" | "saved" | "unsaved";
  dateSaved: "all" | "today" | "week" | "month";
  unreadOnly: boolean;
  hasFieldNote: boolean;
  hasCreativeSpark: boolean;
}

const initialSearchFilters: SearchFilters = {
  query: "",
  stream: "All",
  shelfId: "All",
  moodLabel: "All",
  source: "",
  tag: "",
  savedStatus: "all",
  dateSaved: "all",
  unreadOnly: false,
  hasFieldNote: false,
  hasCreativeSpark: false
};

const dailyLabels: Array<{ key: Stream; label: string }> = [
  { key: "Good Things", label: "Today's Good Signal" },
  { key: "Beautiful Things", label: "Today's Beautiful Signal" },
  { key: "Creative Things", label: "Today's Creative Signal" },
  { key: "Thoughtful Things", label: "A Thought to Carry" }
];

const streamIntroductions: Record<Stream, string> = {
  "Good Things": "Grounded stories of repair, restoration and people solving real problems.",
  "Beautiful Things": "Visual inspiration, places, materials, craft, atmosphere and form.",
  "Creative Things": "Makers, artists, animation, games, experiments, studios and process.",
  "Thoughtful Things": "Essays, principles and ideas that help attention deepen rather than scatter."
};

const closingLines = [
  "That's enough signal for now.",
  "You have enough beauty to carry into the day.",
  "Close the cabinet. Go make something small.",
  "The world is still making things. So can you."
];

function createShelfId(name: string) {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${base || "shelf"}-${Date.now().toString(36)}`;
}

function isWithinSavedWindow(savedAt: string | undefined, windowName: SearchFilters["dateSaved"]) {
  if (windowName === "all") {
    return true;
  }

  if (!savedAt) {
    return false;
  }

  const savedTime = new Date(savedAt).getTime();
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  if (windowName === "today") {
    return new Date(savedAt).toDateString() === new Date().toDateString();
  }

  if (windowName === "week") {
    return now - savedTime <= day * 7;
  }

  return now - savedTime <= day * 31;
}

function SectionHeading({
  eyebrow,
  title,
  body,
  action
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="serif-title mt-1 text-3xl sm:text-4xl">{title}</h2>
        {body ? <p className="muted mt-2 max-w-2xl">{body}</p> : null}
      </div>
      {action}
    </div>
  );
}

function StreamIcon({ stream, size = 20 }: { stream: Stream; size?: number }) {
  if (stream === "Beautiful Things") {
    return <Palette aria-hidden="true" size={size} />;
  }

  if (stream === "Creative Things") {
    return <Sparkles aria-hidden="true" size={size} />;
  }

  if (stream === "Thoughtful Things") {
    return <Moon aria-hidden="true" size={size} />;
  }

  return <Leaf aria-hidden="true" size={size} />;
}

export default function App() {
  const [preferences, setPreferences] = useLocalStorage<Preferences>(
    "sagerium:preferences",
    defaultPreferences
  );
  const [shelves, setShelves] = useLocalStorage<Shelf[]>("sagerium:shelves", defaultShelves);
  const [savedSignals, setSavedSignals] = useLocalStorage<Record<string, SavedSignal>>(
    "sagerium:saved-signals",
    {}
  );
  const [fieldNotes, setFieldNotes] = useLocalStorage<Record<string, string>>("sagerium:field-notes", {});
  const [readItems, setReadItems] = useLocalStorage<string[]>("sagerium:read-items", []);
  const [manualSignals, setManualSignals] = useLocalStorage<Signal[]>("sagerium:manual-signals", []);

  const [activeView, setActiveView] = useState<View>("daily");
  const [activeStream, setActiveStream] = useState<Stream>("Good Things");
  const [selectedSignalId, setSelectedSignalId] = useState<string>(mockSignals[0].id);
  const [selectedShelfId, setSelectedShelfId] = useState<string>(defaultShelves[0].id);
  const [saveTarget, setSaveTarget] = useState<Signal | null>(null);
  const [quietEnded, setQuietEnded] = useState(false);
  const [quietSeed, setQuietSeed] = useState(0);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>(initialSearchFilters);

  const allSignals = useMemo(() => [...mockSignals, ...manualSignals], [manualSignals]);
  const selectedSignal = allSignals.find((signal) => signal.id === selectedSignalId) ?? allSignals[0];
  const readSet = useMemo(() => new Set(readItems), [readItems]);

  const savedList = useMemo(
    () =>
      allSignals
        .filter((signal) => savedSignals[signal.id])
        .sort((a, b) => {
          const left = savedSignals[a.id]?.savedAt ?? "";
          const right = savedSignals[b.id]?.savedAt ?? "";
          return right.localeCompare(left);
        }),
    [allSignals, savedSignals]
  );

  const dailySignals = useMemo(
    () =>
      dailyLabels
        .map(({ key }) =>
          allSignals
            .filter((signal) => signal.stream === key)
            .sort((a, b) => b.date.localeCompare(a.date))[0]
        )
        .filter(Boolean) as Signal[],
    [allSignals]
  );

  const featuredSignal = dailySignals[0] ?? allSignals[0];

  const quietSignals = useMemo(() => {
    const matched = allSignals
      .filter((signal) => signalMatchesMood(signal, preferences.preferredMoods))
      .sort((a, b) => b.date.localeCompare(a.date));
    const start = matched.length ? quietSeed % matched.length : 0;
    const rotated = [...matched.slice(start), ...matched.slice(0, start)];
    return rotated.slice(0, preferences.quietFeedLength);
  }, [allSignals, preferences.preferredMoods, preferences.quietFeedLength, quietSeed]);

  const searchResults = useMemo(
    () =>
      allSignals.filter((signal) => {
        const saved = savedSignals[signal.id];
        const haystack = [
          signal.title,
          signal.subtitle,
          signal.category,
          signal.stream,
          signal.source,
          signal.tags.join(" "),
          signal.moodLabels.join(" ")
        ]
          .join(" ")
          .toLowerCase();

        if (searchFilters.query && !haystack.includes(searchFilters.query.toLowerCase())) {
          return false;
        }

        if (searchFilters.stream !== "All" && signal.stream !== searchFilters.stream) {
          return false;
        }

        if (searchFilters.shelfId !== "All" && saved?.shelfId !== searchFilters.shelfId) {
          return false;
        }

        if (searchFilters.moodLabel !== "All" && !signal.moodLabels.includes(searchFilters.moodLabel)) {
          return false;
        }

        if (searchFilters.source && !signal.source.toLowerCase().includes(searchFilters.source.toLowerCase())) {
          return false;
        }

        if (
          searchFilters.tag &&
          !signal.tags.some((tag) => tag.toLowerCase().includes(searchFilters.tag.toLowerCase()))
        ) {
          return false;
        }

        if (searchFilters.savedStatus === "saved" && !saved) {
          return false;
        }

        if (searchFilters.savedStatus === "unsaved" && saved) {
          return false;
        }

        if (!isWithinSavedWindow(saved?.savedAt, searchFilters.dateSaved)) {
          return false;
        }

        if (searchFilters.unreadOnly && readSet.has(signal.id)) {
          return false;
        }

        if (searchFilters.hasFieldNote && !(fieldNotes[signal.id] || saved?.fieldNote)?.trim()) {
          return false;
        }

        if (searchFilters.hasCreativeSpark && signal.creativeSparks.length === 0) {
          return false;
        }

        return true;
      }),
    [allSignals, fieldNotes, readSet, savedSignals, searchFilters]
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", preferences.theme === "dark");
  }, [preferences.theme]);

  useEffect(() => {
    const reduceFromSystem = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (preferences.reducedMotion || reduceFromSystem) {
      return;
    }

    anime({
      targets: ".page-enter",
      opacity: [0, 1],
      translateY: [8, 0],
      duration: 420,
      easing: "easeOutCubic"
    });
  }, [activeStream, activeView, preferences.reducedMotion, selectedShelfId, selectedSignalId]);

  function updatePreferences(partial: Partial<Preferences>) {
    setPreferences((current) => ({ ...current, ...partial }));
  }

  function navigate(view: View, stream?: Stream) {
    if (stream) {
      setActiveStream(stream);
    }
    setActiveView(view);
  }

  function togglePreferredMood(mood: MoodNeed) {
    setPreferences((current) => {
      const selected = current.preferredMoods.includes(mood)
        ? current.preferredMoods.filter((item) => item !== mood)
        : [...current.preferredMoods, mood];
      return { ...current, preferredMoods: selected };
    });
  }

  function toggleFavouriteStream(stream: Stream) {
    setPreferences((current) => {
      const selected = current.favouriteStreams.includes(stream)
        ? current.favouriteStreams.filter((item) => item !== stream)
        : [...current.favouriteStreams, stream];
      return { ...current, favouriteStreams: selected };
    });
  }

  function openSignal(signal: Signal) {
    setSelectedSignalId(signal.id);
    setReadItems((current) => (current.includes(signal.id) ? current : [...current, signal.id]));
    setActiveView("detail");
  }

  function saveSignal(payload: {
    signalId: string;
    shelfId: string;
    newShelfName?: string;
    fieldNote: string;
    moodLabels: MoodLabel[];
    tags: string[];
  }) {
    let nextShelfId = payload.shelfId;

    if (payload.newShelfName) {
      nextShelfId = createShelfId(payload.newShelfName);
      const newShelf: Shelf = {
        id: nextShelfId,
        name: payload.newShelfName,
        description: "A custom Shelf for discoveries worth returning to.",
        createdAt: new Date().toISOString()
      };
      setShelves((current) => [...current, newShelf]);
      setSelectedShelfId(nextShelfId);
    }

    setSavedSignals((current) => ({
      ...current,
      [payload.signalId]: {
        signalId: payload.signalId,
        shelfId: nextShelfId,
        savedAt: current[payload.signalId]?.savedAt ?? new Date().toISOString(),
        fieldNote: payload.fieldNote,
        moodLabels: payload.moodLabels,
        tags: payload.tags
      }
    }));

    if (payload.fieldNote.trim()) {
      setFieldNotes((current) => ({ ...current, [payload.signalId]: payload.fieldNote }));
    }

    setSaveTarget(null);
  }

  function removeSavedSignal(signalId: string) {
    setSavedSignals((current) => {
      const next = { ...current };
      delete next[signalId];
      return next;
    });
    setSaveTarget(null);
  }

  function updateFieldNote(signalId: string, value: string) {
    setFieldNotes((current) => ({ ...current, [signalId]: value }));
    setSavedSignals((current) => {
      const saved = current[signalId];
      if (!saved) {
        return current;
      }

      return {
        ...current,
        [signalId]: {
          ...saved,
          fieldNote: value
        }
      };
    });
  }

  function handleManualSave(draft: ManualSignalDraft) {
    const id = makeManualSignalId();
    const tags = draft.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    const signal: Signal = {
      id,
      title: draft.title,
      subtitle: draft.notes || "A personally saved discovery from outside Sagerium's starting archive.",
      category: draft.category,
      stream: draft.stream,
      source: draft.source,
      sourceUrl: draft.url,
      imageUrl: draft.imageUrl || undefined,
      tags,
      moodLabels: draft.moodLabels,
      date: new Date().toISOString().slice(0, 10),
      readingTime: "Saved link",
      creativeSparks: [
        "Save one material, colour or structure from this link.",
        "Turn this discovery into a weekend experiment.",
        "Write a title for the feeling this gives you."
      ]
    };

    setManualSignals((current) => [signal, ...current]);
    setSavedSignals((current) => ({
      ...current,
      [id]: {
        signalId: id,
        shelfId: draft.shelfId,
        savedAt: new Date().toISOString(),
        fieldNote: draft.notes,
        moodLabels: draft.moodLabels,
        tags
      }
    }));
    setFieldNotes((current) => ({ ...current, [id]: draft.notes }));
    setSelectedSignalId(id);
    setActiveView("detail");
  }

  function updateSearchFilter<K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) {
    setSearchFilters((current) => ({ ...current, [key]: value }));
  }

  if (!preferences.hasOnboarded) {
    return (
      <Onboarding
        selectedMoods={preferences.preferredMoods}
        favouriteStreams={preferences.favouriteStreams}
        onToggleMood={togglePreferredMood}
        onToggleStream={toggleFavouriteStream}
        onComplete={() => updatePreferences({ hasOnboarded: true })}
      />
    );
  }

  return (
    <div className="app-shell min-h-screen">
      <Navigation
        activeView={activeView}
        activeStream={activeStream}
        theme={preferences.theme}
        onNavigate={navigate}
        onToggleTheme={() => updatePreferences({ theme: preferences.theme === "dark" ? "light" : "dark" })}
      />
      <main id="main-content" className="page-enter mx-auto grid max-w-7xl gap-8 px-4 py-7 sm:px-6 lg:py-10">
        {activeView === "daily" ? renderDailyOpening() : null}
        {activeView === "quiet" ? renderQuietFeed() : null}
        {activeView === "stream" ? renderStreamPage(activeStream) : null}
        {activeView === "detail" ? renderSignalDetail(selectedSignal) : null}
        {activeView === "cabinet" ? renderCabinet() : null}
        {activeView === "shelf" ? renderShelfDetail() : null}
        {activeView === "search" ? renderSearch() : null}
        {activeView === "settings" ? renderSettings() : null}
      </main>

      {saveTarget ? (
        <SaveModal
          signal={saveTarget}
          shelves={shelves}
          existing={savedSignals[saveTarget.id]}
          fieldNote={fieldNotes[saveTarget.id] ?? ""}
          onClose={() => setSaveTarget(null)}
          onSave={saveSignal}
          onRemove={removeSavedSignal}
        />
      ) : null}
    </div>
  );

  function renderDailyOpening() {
    const sparkSource = dailySignals.find((signal) => signal.stream === "Creative Things") ?? featuredSignal;
    const spark = buildGeneratedSpark(sparkSource, new Date().getDate());

    return (
      <>
        <section className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="grid gap-5">
            <div>
              <p className="eyebrow">Daily Opening</p>
              <h1 className="serif-title mt-2 max-w-4xl text-5xl leading-tight sm:text-7xl">
                Today, people are still making beautiful things.
              </h1>
              <p className="muted mt-5 max-w-2xl text-lg leading-8">
                A calm page of credible hope, visual signal and creative fuel. No breaking banners.
                No endless feed.
              </p>
            </div>
            <SignalCard
              signal={featuredSignal}
              saved={Boolean(savedSignals[featuredSignal.id])}
              read={readSet.has(featuredSignal.id)}
              onOpen={openSignal}
              onSave={setSaveTarget}
              featured
            />
          </div>

          <aside className="grid content-start gap-4">
            <MoodFilter selected={preferences.preferredMoods} onToggle={togglePreferredMood} />
            <section className="surface grid gap-3 rounded-lg p-5">
              <div className="flex items-center gap-2">
                <Sparkles aria-hidden="true" size={18} style={{ color: "var(--accent-strong)" }} />
                <h2 className="text-sm font-extrabold">Creative Spark of the day</h2>
              </div>
              <p className="serif-title text-2xl">{spark}</p>
              <button className="btn btn-secondary w-fit" type="button" onClick={() => openSignal(sparkSource)}>
                Open the source Signal
              </button>
            </section>
            <section className="surface grid gap-3 rounded-lg p-5">
              <h2 className="text-sm font-extrabold">
                <Tooltip label="Shelves are custom local collections inside The Cabinet.">
                  Recently saved Shelves
                </Tooltip>
              </h2>
              <div className="grid gap-2">
                {shelves.slice(0, 4).map((shelf) => {
                  const count = Object.values(savedSignals).filter((item) => item.shelfId === shelf.id).length;
                  return (
                    <button
                      key={shelf.id}
                      className="flex items-center justify-between rounded-lg border p-3 text-left"
                      style={{ borderColor: "var(--line)", background: "var(--surface-strong)" }}
                      type="button"
                      onClick={() => {
                        setSelectedShelfId(shelf.id);
                        navigate("shelf");
                      }}
                    >
                      <span className="font-bold">{shelf.name}</span>
                      <span className="chip">{count}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          </aside>
        </section>

        <section className="grid gap-5">
          <SectionHeading
            eyebrow="Five careful items"
            title="Open only what is worth carrying"
            body="The Daily Opening pairs one good thing, one beautiful thing, one creative thing, one idea and one small prompt."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {dailyLabels.map(({ key, label }) => {
              const signal = dailySignals.find((item) => item.stream === key);
              if (!signal) {
                return null;
              }

              return (
                <div key={key} className="grid gap-3">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold">
                    <StreamIcon stream={key} size={18} />
                    {label}
                  </h3>
                  <SignalCard
                    signal={signal}
                    saved={Boolean(savedSignals[signal.id])}
                    read={readSet.has(signal.id)}
                    onOpen={openSignal}
                    onSave={setSaveTarget}
                    density="compact"
                  />
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid gap-5">
          <SectionHeading
            eyebrow="Streams"
            title="Choose a kind of signal"
            body="Each stream has a different way of restoring attention: repair, beauty, creative process or thoughtful depth."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {streams.map((stream) => {
              const count = allSignals.filter((signal) => signal.stream === stream).length;
              return (
                <button
                  type="button"
                  key={stream}
                  className="surface rounded-lg p-5 text-left transition-transform hover:-translate-y-1"
                  onClick={() => navigate("stream", stream)}
                >
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-lg"
                    style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}
                  >
                    <StreamIcon stream={stream} />
                  </span>
                  <h3 className="serif-title mt-5 text-2xl">{stream}</h3>
                  <p className="muted mt-2 text-sm">{streamIntroductions[stream]}</p>
                  <span className="chip mt-5">{count} Signals</span>
                </button>
              );
            })}
          </div>
        </section>
      </>
    );
  }

  function renderQuietFeed() {
    if (quietEnded) {
      const line = closingLines[quietSeed % closingLines.length];
      return (
        <section className="grid min-h-[62vh] place-items-center">
          <div className="surface max-w-2xl rounded-lg p-8 text-center sm:p-12">
            <span
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-lg"
              style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}
            >
              <EyeOff aria-hidden="true" />
            </span>
            <p className="eyebrow mt-6">Quiet Feed closed</p>
            <h1 className="serif-title mt-2 text-4xl sm:text-5xl">{line}</h1>
            <p className="muted mx-auto mt-4 max-w-xl">
              Sagerium will not ask for another scroll. The cabinet can reopen when you choose.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                className="btn btn-primary"
                type="button"
                onClick={() => {
                  setQuietEnded(false);
                  setQuietSeed((seed) => seed + 1);
                }}
              >
                <RefreshCcw aria-hidden="true" size={18} />
                Reopen gently
              </button>
              <button className="btn btn-secondary" type="button" onClick={() => navigate("daily")}>
                Return to Daily Opening
              </button>
            </div>
          </div>
        </section>
      );
    }

    return (
      <>
        <section className="grid gap-5 lg:grid-cols-[1fr_0.35fr]">
          <div>
            <p className="eyebrow">The Quiet Feed</p>
            <h1 className="serif-title mt-2 max-w-4xl text-5xl leading-tight sm:text-6xl">
              Three to five Signals. Then a door that closes.
            </h1>
            <p className="muted mt-4 max-w-2xl text-lg leading-8">
              A browsing session for attention, not appetite. The current session shows{" "}
              {preferences.quietFeedLength} items.
            </p>
          </div>
          <MoodFilter selected={preferences.preferredMoods} onToggle={togglePreferredMood} compact />
        </section>

        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {quietSignals.map((signal) => (
            <SignalCard
              key={signal.id}
              signal={signal}
              saved={Boolean(savedSignals[signal.id])}
              read={readSet.has(signal.id)}
              onOpen={openSignal}
              onSave={setSaveTarget}
              density={preferences.density}
            />
          ))}
        </section>

        <section className="surface grid gap-4 rounded-lg p-6 text-center">
          <h2 className="serif-title text-3xl">Enough signal for this session?</h2>
          <p className="muted mx-auto max-w-xl">
            Close the feed before it turns into noise. Keep the spark, leave the scroll.
          </p>
          <button className="btn btn-primary mx-auto" type="button" onClick={() => setQuietEnded(true)}>
            Close the cabinet
          </button>
        </section>
      </>
    );
  }

  function renderStreamPage(stream: Stream) {
    const streamSignals = allSignals
      .filter((signal) => signal.stream === stream)
      .filter((signal) => signalMatchesMood(signal, preferences.preferredMoods));

    return (
      <>
        <section className="grid gap-5 lg:grid-cols-[1fr_0.38fr]">
          <div>
            <p className="eyebrow">{stream}</p>
            <h1 className="serif-title mt-2 max-w-4xl text-5xl leading-tight sm:text-6xl">
              {streamIntroductions[stream]}
            </h1>
            <p className="muted mt-4 max-w-2xl text-lg leading-8">
              Filtered by the moods you selected. Clear a mood to widen the stream.
            </p>
          </div>
          <MoodFilter selected={preferences.preferredMoods} onToggle={togglePreferredMood} compact />
        </section>
        {streamSignals.length ? (
          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {streamSignals.map((signal) => (
              <SignalCard
                key={signal.id}
                signal={signal}
                saved={Boolean(savedSignals[signal.id])}
                read={readSet.has(signal.id)}
                onOpen={openSignal}
                onSave={setSaveTarget}
                density={preferences.density}
              />
            ))}
          </section>
        ) : (
          <EmptyState
            kind="spark"
            title="No Signals in this exact mood yet"
            body="Sagerium is intentionally narrow here. Try clearing one mood or opening Search for a wider view."
            actionLabel="Open Search"
            onAction={() => navigate("search")}
          />
        )}
      </>
    );
  }

  function renderSignalDetail(signal: Signal) {
    const saved = savedSignals[signal.id];
    const related = allSignals
      .filter((item) => item.stream === signal.stream && item.id !== signal.id)
      .slice(0, 3);

    return (
      <>
        <button className="btn btn-ghost w-fit" type="button" onClick={() => navigate("daily")}>
          <ArrowLeft aria-hidden="true" size={18} />
          Back to Daily Opening
        </button>

        <article className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="image-treatment min-h-[24rem] overflow-hidden rounded-lg">
            {signal.imageUrl ? (
              <img src={signal.imageUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center">
                <Sparkles aria-hidden="true" size={42} />
              </div>
            )}
          </div>

          <div className="grid content-center gap-5">
            <div className="flex flex-wrap gap-2">
              <span className="chip chip-active">{signal.stream}</span>
              <span className="chip">{signal.category}</span>
              {signal.specimen ? (
                <span className="chip">
                  <Gem aria-hidden="true" size={14} />
                  Specimen
                </span>
              ) : null}
            </div>
            <div>
              <p className="eyebrow">
                <Tooltip label="A Signal is a sourced discovery worth noticing: good, beautiful, creative or thoughtful.">
                  Signal
                </Tooltip>
              </p>
              <h1 className="serif-title mt-2 text-5xl leading-tight sm:text-6xl">{signal.title}</h1>
              <p className="muted mt-5 text-lg leading-8">{signal.subtitle}</p>
            </div>
            <div className="surface-muted grid gap-3 rounded-lg p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold">Source</p>
                  <p className="muted text-sm">
                    {signal.source} · {formatDate(signal.date)} · {signal.readingTime}
                  </p>
                </div>
                <a className="btn btn-secondary" href={signal.sourceUrl} target="_blank" rel="noreferrer">
                  <ExternalLink aria-hidden="true" size={17} />
                  Visit source
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {signal.tags.map((tag) => (
                <span className="chip" key={tag}>
                  #{tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                className={`btn ${saved ? "btn-primary" : "btn-secondary"}`}
                type="button"
                aria-pressed={Boolean(saved)}
                onClick={() => setSaveTarget(signal)}
              >
                {saved ? <BookmarkCheck aria-hidden="true" size={18} /> : <Bookmark aria-hidden="true" size={18} />}
                {saved ? "Saved in Cabinet" : "Save to Cabinet"}
              </button>
              <button className="btn btn-secondary" type="button" onClick={() => navigate("quiet")}>
                <Telescope aria-hidden="true" size={18} />
                Return to Quiet Feed
              </button>
            </div>
          </div>
        </article>

        <section className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <FieldNotesEditor
            value={fieldNotes[signal.id] ?? saved?.fieldNote ?? ""}
            onChange={(value) => updateFieldNote(signal.id, value)}
          />
          <CreativeSparksPanel signal={signal} saved={Boolean(saved)} />
        </section>

        <section className="grid gap-5">
          <SectionHeading
            eyebrow="Nearby Signals"
            title="Stay with the same kind of noticing"
            body="A small cluster from the same stream, kept finite on purpose."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <SignalCard
                key={item.id}
                signal={item}
                saved={Boolean(savedSignals[item.id])}
                read={readSet.has(item.id)}
                onOpen={openSignal}
                onSave={setSaveTarget}
                density="compact"
              />
            ))}
          </div>
        </section>
      </>
    );
  }

  function renderCabinet() {
    return (
      <>
        <section className="grid gap-4">
          <p className="eyebrow">The Cabinet</p>
          <h1 className="serif-title max-w-4xl text-5xl leading-tight sm:text-6xl">
            Saved inspiration, kept close and quiet.
          </h1>
          <p className="muted max-w-2xl text-lg leading-8">
            Your Shelves, Field Notes and manually saved discoveries live locally in this browser.
          </p>
        </section>

        <ManualSaveForm shelves={shelves} onSubmit={handleManualSave} />

        <section className="grid gap-5">
          <SectionHeading
            eyebrow="Shelves"
            title="Open a Shelf"
            body="Custom collections for future houses, garden ideas, manga mood, visual communication and small things to make."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {shelves.map((shelf) => {
              const count = Object.values(savedSignals).filter((item) => item.shelfId === shelf.id).length;
              return (
                <button
                  key={shelf.id}
                  type="button"
                  className="surface rounded-lg p-5 text-left transition-transform hover:-translate-y-1"
                  onClick={() => {
                    setSelectedShelfId(shelf.id);
                    navigate("shelf");
                  }}
                >
                  <FolderOpen aria-hidden="true" style={{ color: "var(--accent-strong)" }} />
                  <h2 className="serif-title mt-4 text-2xl">{shelf.name}</h2>
                  <p className="muted mt-2 text-sm">{shelf.description}</p>
                  <span className="chip mt-5">{count} saved</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="grid gap-5">
          <SectionHeading
            eyebrow="Saved Signals"
            title="Recently placed in the Cabinet"
            body="Each saved item keeps its source, mood labels, tags, save date and Field Note."
          />
          {savedList.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {savedList.slice(0, 6).map((signal) => (
                <SignalCard
                  key={signal.id}
                  signal={signal}
                  saved
                  read={readSet.has(signal.id)}
                  onOpen={openSignal}
                  onSave={setSaveTarget}
                  density={preferences.density}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="The Cabinet is waiting for its first Signal"
              body="Save one beautiful or useful thing. No guilt, no streaks, no pressure to collect everything."
              actionLabel="Open the Daily Opening"
              onAction={() => navigate("daily")}
            />
          )}
        </section>
      </>
    );
  }

  function renderShelfDetail() {
    const shelf = shelves.find((item) => item.id === selectedShelfId) ?? shelves[0];
    const shelfSignals = allSignals.filter((signal) => savedSignals[signal.id]?.shelfId === shelf.id);

    return (
      <>
        <button className="btn btn-ghost w-fit" type="button" onClick={() => navigate("cabinet")}>
          <ArrowLeft aria-hidden="true" size={18} />
          Back to Cabinet
        </button>
        <section className="grid gap-3">
          <p className="eyebrow">
            <Tooltip label="A Shelf is a custom saved collection inside The Cabinet.">
              Shelf
            </Tooltip>
          </p>
          <h1 className="serif-title max-w-4xl text-5xl leading-tight sm:text-6xl">{shelf.name}</h1>
          <p className="muted max-w-2xl text-lg leading-8">{shelf.description}</p>
        </section>

        {shelfSignals.length ? (
          <section className="grid gap-5 lg:grid-cols-2">
            {shelfSignals.map((signal) => {
              const saved = savedSignals[signal.id];
              return (
                <article className="grid gap-4" key={signal.id}>
                  <SignalCard
                    signal={signal}
                    saved={Boolean(saved)}
                    read={readSet.has(signal.id)}
                    onOpen={openSignal}
                    onSave={setSaveTarget}
                    density={preferences.density}
                  />
                  {saved?.fieldNote ? (
                    <div className="surface-muted rounded-lg p-4">
                      <p className="eyebrow">
                        <Tooltip label="Field Notes are short personal reflections attached to a Signal.">
                          Field Note
                        </Tooltip>
                      </p>
                      <p className="mt-2 leading-7">{saved.fieldNote}</p>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </section>
        ) : (
          <EmptyState
            title="This Shelf has room for something worth returning to"
            body="Save a Signal here when it catches in your mind: a material, a room, a method, a possible future."
            actionLabel="Open Search"
            onAction={() => navigate("search")}
          />
        )}
      </>
    );
  }

  function renderSearch() {
    return (
      <>
        <section className="grid gap-4">
          <p className="eyebrow">Search and filter</p>
          <h1 className="serif-title max-w-4xl text-5xl leading-tight sm:text-6xl">
            Find the signal you meant to keep.
          </h1>
          <p className="muted max-w-2xl text-lg leading-8">
            Search by stream, Shelf, mood label, source, tag, saved state, date saved, unread status, Field Notes and Creative Sparks.
          </p>
        </section>

        <section className="surface grid gap-5 rounded-lg p-5">
          <div className="flex items-center gap-2">
            <Filter aria-hidden="true" size={19} style={{ color: "var(--accent-strong)" }} />
            <h2 className="serif-title text-2xl">Filters</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <label className="grid gap-2 text-sm font-bold xl:col-span-2">
              Search
              <span className="relative">
                <Search aria-hidden="true" className="absolute left-3 top-3" size={18} />
                <input
                  className="input pl-10"
                  value={searchFilters.query}
                  onChange={(event) => updateSearchFilter("query", event.target.value)}
                  placeholder="garden, repair, manga, timber..."
                />
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Stream
              <select
                className="input"
                value={searchFilters.stream}
                onChange={(event) => updateSearchFilter("stream", event.target.value as SearchFilters["stream"])}
              >
                <option value="All">All streams</option>
                {streams.map((stream) => (
                  <option key={stream} value={stream}>
                    {stream}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Shelf
              <select
                className="input"
                value={searchFilters.shelfId}
                onChange={(event) => updateSearchFilter("shelfId", event.target.value)}
              >
                <option value="All">All Shelves</option>
                {shelves.map((shelf) => (
                  <option key={shelf.id} value={shelf.id}>
                    {shelf.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Mood label
              <select
                className="input"
                value={searchFilters.moodLabel}
                onChange={(event) => updateSearchFilter("moodLabel", event.target.value as SearchFilters["moodLabel"])}
              >
                <option value="All">All moods</option>
                {moodLabels.map((label) => (
                  <option key={label} value={label}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Source
              <input
                className="input"
                value={searchFilters.source}
                onChange={(event) => updateSearchFilter("source", event.target.value)}
                placeholder="Archive, journal..."
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Tag
              <input
                className="input"
                value={searchFilters.tag}
                onChange={(event) => updateSearchFilter("tag", event.target.value)}
                placeholder="ceramics"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Saved status
              <select
                className="input"
                value={searchFilters.savedStatus}
                onChange={(event) => updateSearchFilter("savedStatus", event.target.value as SearchFilters["savedStatus"])}
              >
                <option value="all">Saved and unsaved</option>
                <option value="saved">Saved only</option>
                <option value="unsaved">Unsaved only</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Date saved
              <select
                className="input"
                value={searchFilters.dateSaved}
                onChange={(event) => updateSearchFilter("dateSaved", event.target.value as SearchFilters["dateSaved"])}
              >
                <option value="all">Any time</option>
                <option value="today">Today</option>
                <option value="week">Past week</option>
                <option value="month">Past month</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              ["unreadOnly", "Unread"],
              ["hasFieldNote", "Has Field Note"],
              ["hasCreativeSpark", "Has Creative Spark"]
            ].map(([key, label]) => {
              const filterKey = key as "unreadOnly" | "hasFieldNote" | "hasCreativeSpark";
              return (
                <button
                  key={key}
                  type="button"
                  className={`chip ${searchFilters[filterKey] ? "chip-active" : ""}`}
                  aria-pressed={searchFilters[filterKey]}
                  onClick={() => updateSearchFilter(filterKey, !searchFilters[filterKey])}
                >
                  {searchFilters[filterKey] ? <Check aria-hidden="true" size={14} /> : null}
                  {label}
                </button>
              );
            })}
            <button className="chip" type="button" onClick={() => setSearchFilters(initialSearchFilters)}>
              Clear filters
            </button>
          </div>
        </section>

        <section className="grid gap-5">
          <SectionHeading
            eyebrow={`${searchResults.length} result${searchResults.length === 1 ? "" : "s"}`}
            title="Signals found"
          />
          {searchResults.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {searchResults.map((signal) => (
                <SignalCard
                  key={signal.id}
                  signal={signal}
                  saved={Boolean(savedSignals[signal.id])}
                  read={readSet.has(signal.id)}
                  onOpen={openSignal}
                  onSave={setSaveTarget}
                  density={preferences.density}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              kind="spark"
              title="Nothing matches that cabinet map"
              body="Try one fewer filter or save something manually if the discovery came from outside Sagerium."
              actionLabel="Reset filters"
              onAction={() => setSearchFilters(initialSearchFilters)}
            />
          )}
        </section>
      </>
    );
  }

  function renderSettings() {
    return (
      <>
        <section className="grid gap-4">
          <p className="eyebrow">Settings</p>
          <h1 className="serif-title max-w-4xl text-5xl leading-tight sm:text-6xl">
            Keep the observatory comfortable.
          </h1>
          <p className="muted max-w-2xl text-lg leading-8">
            Preferences are remembered locally: theme, moods, favourite streams, read items, session length, density and reduced motion.
          </p>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <div className="surface grid gap-5 rounded-lg p-5">
            <div className="flex items-center gap-2">
              <Settings aria-hidden="true" style={{ color: "var(--accent-strong)" }} />
              <h2 className="serif-title text-2xl">Appearance</h2>
            </div>
            <fieldset className="grid gap-3">
              <legend className="text-sm font-bold">Theme</legend>
              <div className="flex flex-wrap gap-2">
                {(["light", "dark"] as const).map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    className={`btn ${preferences.theme === theme ? "btn-primary" : "btn-secondary"}`}
                    aria-pressed={preferences.theme === theme}
                    onClick={() => updatePreferences({ theme })}
                  >
                    {theme === "light" ? <Sun aria-hidden="true" size={18} /> : <Moon aria-hidden="true" size={18} />}
                    {theme === "light" ? "Light" : "Dark"}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="grid gap-3">
              <legend className="text-sm font-bold">Density</legend>
              <div className="flex flex-wrap gap-2">
                {(["generous", "compact"] as const).map((density) => (
                  <button
                    key={density}
                    type="button"
                    className={`btn ${preferences.density === density ? "btn-primary" : "btn-secondary"}`}
                    aria-pressed={preferences.density === density}
                    onClick={() => updatePreferences({ density })}
                  >
                    <SlidersHorizontal aria-hidden="true" size={18} />
                    {density}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="flex items-center justify-between gap-4 rounded-lg border p-4" style={{ borderColor: "var(--line)" }}>
              <span>
                <span className="block font-bold">Reduced motion</span>
                <span className="muted text-sm">Limit transitions and microinteractions.</span>
              </span>
              <input
                type="checkbox"
                checked={preferences.reducedMotion}
                onChange={(event) => updatePreferences({ reducedMotion: event.target.checked })}
                className="h-5 w-5"
              />
            </label>
          </div>

          <div className="surface grid gap-5 rounded-lg p-5">
            <div className="flex items-center gap-2">
              <CalendarDays aria-hidden="true" style={{ color: "var(--accent-strong)" }} />
              <h2 className="serif-title text-2xl">Quiet Feed</h2>
            </div>
            <fieldset className="grid gap-3">
              <legend className="text-sm font-bold">Session length</legend>
              <div className="flex flex-wrap gap-2">
                {([3, 4, 5] as const).map((length) => (
                  <button
                    key={length}
                    type="button"
                    className={`btn ${preferences.quietFeedLength === length ? "btn-primary" : "btn-secondary"}`}
                    aria-pressed={preferences.quietFeedLength === length}
                    onClick={() => updatePreferences({ quietFeedLength: length })}
                  >
                    {length} Signals
                  </button>
                ))}
              </div>
            </fieldset>
            <p className="muted leading-7">
              Sagerium deliberately avoids infinite scroll. The end of a session is treated as a useful part of the experience.
            </p>
            <button
              className="btn btn-secondary w-fit"
              type="button"
              onClick={() => {
                setQuietEnded(false);
                setQuietSeed((seed) => seed + 1);
                navigate("quiet");
              }}
            >
              <Telescope aria-hidden="true" size={18} />
              Start a new Quiet Feed
            </button>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-2">
          <div className="surface rounded-lg p-5">
            <MoodFilter selected={preferences.preferredMoods} onToggle={togglePreferredMood} compact />
          </div>
          <div className="surface grid gap-4 rounded-lg p-5">
            <div>
              <p className="eyebrow">Favourite streams</p>
              <h2 className="serif-title text-2xl">Remembered doors</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {streams.map((stream) => {
                const active = preferences.favouriteStreams.includes(stream);
                return (
                  <button
                    key={stream}
                    type="button"
                    className={`chip ${active ? "chip-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => toggleFavouriteStream(stream)}
                  >
                    {active ? <Check aria-hidden="true" size={14} /> : null}
                    {stream}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="surface grid gap-4 rounded-lg p-5">
          <div className="flex items-start gap-3">
            <Archive aria-hidden="true" style={{ color: "var(--accent-strong)" }} />
            <div>
              <h2 className="serif-title text-2xl">Local memory</h2>
              <p className="muted mt-2">
                Saved Signals, Shelves, Field Notes, read items and preferences are stored in this browser's local storage.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-secondary" type="button" onClick={() => setReadItems([])}>
              Mark all unread
            </button>
            <button className="btn btn-secondary" type="button" onClick={() => updatePreferences({ hasOnboarded: false })}>
              Replay onboarding
            </button>
          </div>
        </section>
      </>
    );
  }
}
