export type Stream =
  | "Good Things"
  | "Beautiful Things"
  | "Creative Things"
  | "Thoughtful Things";

export type MoodLabel =
  | "calming"
  | "useful"
  | "beautiful"
  | "inspiring"
  | "idea-generating"
  | "hopeful"
  | "strange"
  | "elegant"
  | "restorative";

export type MoodNeed =
  | "Restore my faith"
  | "Show me beauty"
  | "Give me creative fuel"
  | "Calm my brain"
  | "Make me want to make something"
  | "Show me people solving things"
  | "Surprise me gently"
  | "Take me somewhere beautiful"
  | "Help me think differently";

export type ThemePreference = "light" | "dark";
export type DensityPreference = "generous" | "compact";

export interface Signal {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  stream: Stream;
  source: string;
  sourceUrl: string;
  imageUrl?: string;
  tags: string[];
  moodLabels: MoodLabel[];
  date: string;
  readingTime: string;
  saved?: boolean;
  fieldNotes?: string;
  creativeSparks: string[];
  specimen?: boolean;
  unread?: boolean;
}

export interface SavedSignal {
  signalId: string;
  shelfId: string;
  savedAt: string;
  fieldNote: string;
  moodLabels: MoodLabel[];
  tags: string[];
}

export interface Shelf {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
}

export interface Preferences {
  theme: ThemePreference;
  preferredMoods: MoodNeed[];
  favouriteStreams: Stream[];
  quietFeedLength: 3 | 4 | 5;
  density: DensityPreference;
  reducedMotion: boolean;
  hasOnboarded: boolean;
}

export interface ManualSignalDraft {
  url: string;
  title: string;
  source: string;
  category: string;
  stream: Stream;
  imageUrl: string;
  tags: string;
  notes: string;
  shelfId: string;
  moodLabels: MoodLabel[];
}

export type View =
  | "daily"
  | "quiet"
  | "stream"
  | "cabinet"
  | "shelf"
  | "search"
  | "settings"
  | "detail";
