import {
  Archive,
  BookOpen,
  Feather,
  Leaf,
  Moon,
  Palette,
  Search,
  Settings,
  Sparkles,
  Sun,
  Telescope
} from "lucide-react";
import { Stream, ThemePreference, View } from "../types";
import { Tooltip } from "./Tooltip";

interface NavigationProps {
  activeView: View;
  activeStream: Stream;
  theme: ThemePreference;
  onNavigate: (view: View, stream?: Stream) => void;
  onToggleTheme: () => void;
}

const streamItems: Array<{ label: Stream; icon: typeof Leaf }> = [
  { label: "Good Things", icon: Leaf },
  { label: "Beautiful Things", icon: Palette },
  { label: "Creative Things", icon: Sparkles },
  { label: "Thoughtful Things", icon: Feather }
];

export function Navigation({
  activeView,
  activeStream,
  theme,
  onNavigate,
  onToggleTheme
}: NavigationProps) {
  const isStreamActive = activeView === "stream";

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl"
      style={{ borderColor: "var(--line)", background: "color-mix(in srgb, var(--bg) 82%, transparent)" }}
    >
      <a className="skip-link" href="#main-content">
        Skip to Sagerium
      </a>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <button
          type="button"
          className="flex w-fit items-center gap-3 text-left"
          onClick={() => onNavigate("daily")}
          aria-label="Open Daily Opening"
        >
          <span
            className="flex h-11 w-11 items-center justify-center rounded-lg"
            style={{ background: "var(--accent-soft)", color: "var(--accent-strong)" }}
          >
            <Telescope aria-hidden="true" />
          </span>
          <span>
            <span className="serif-title block text-2xl leading-none">Sagerium</span>
            <span className="muted text-xs font-bold">A calm archive of wonder and repair</span>
          </span>
        </button>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={`chip ${activeView === "daily" ? "chip-active" : ""}`}
            aria-current={activeView === "daily" ? "page" : undefined}
            onClick={() => onNavigate("daily")}
          >
            <BookOpen aria-hidden="true" size={16} />
            Daily Opening
          </button>
          <button
            type="button"
            className={`chip ${activeView === "quiet" ? "chip-active" : ""}`}
            aria-current={activeView === "quiet" ? "page" : undefined}
            onClick={() => onNavigate("quiet")}
          >
            <Telescope aria-hidden="true" size={16} />
            Quiet Feed
          </button>
          {streamItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className={`chip ${isStreamActive && activeStream === label ? "chip-active" : ""}`}
              aria-current={isStreamActive && activeStream === label ? "page" : undefined}
              onClick={() => onNavigate("stream", label)}
            >
              <Icon aria-hidden="true" size={16} />
              {label}
            </button>
          ))}
          <button
            type="button"
            className={`chip ${activeView === "cabinet" || activeView === "shelf" ? "chip-active" : ""}`}
            aria-current={activeView === "cabinet" || activeView === "shelf" ? "page" : undefined}
            onClick={() => onNavigate("cabinet")}
          >
            <Archive aria-hidden="true" size={16} />
            <Tooltip label="The Cabinet is your local collection of saved Signals, Shelves and Field Notes.">
              Cabinet
            </Tooltip>
          </button>
          <button
            type="button"
            className={`chip ${activeView === "search" ? "chip-active" : ""}`}
            aria-current={activeView === "search" ? "page" : undefined}
            onClick={() => onNavigate("search")}
          >
            <Search aria-hidden="true" size={16} />
            Search
          </button>
          <button
            type="button"
            className={`btn btn-secondary btn-icon ${activeView === "settings" ? "chip-active" : ""}`}
            aria-label="Open settings"
            aria-current={activeView === "settings" ? "page" : undefined}
            onClick={() => onNavigate("settings")}
          >
            <Settings aria-hidden="true" size={18} />
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-icon"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={onToggleTheme}
          >
            {theme === "dark" ? <Sun aria-hidden="true" size={18} /> : <Moon aria-hidden="true" size={18} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
