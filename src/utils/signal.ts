import { MoodLabel, MoodNeed, Signal, Stream } from "../types";

export const streams: Stream[] = [
  "Good Things",
  "Beautiful Things",
  "Creative Things",
  "Thoughtful Things"
];

export const moodNeeds: MoodNeed[] = [
  "Restore my faith",
  "Show me beauty",
  "Give me creative fuel",
  "Calm my brain",
  "Make me want to make something",
  "Show me people solving things",
  "Surprise me gently",
  "Take me somewhere beautiful",
  "Help me think differently"
];

export const moodLabels: MoodLabel[] = [
  "calming",
  "useful",
  "beautiful",
  "inspiring",
  "idea-generating",
  "hopeful",
  "strange",
  "elegant",
  "restorative"
];

export const moodNeedMap: Record<MoodNeed, MoodLabel[]> = {
  "Restore my faith": ["hopeful", "restorative"],
  "Show me beauty": ["beautiful", "elegant"],
  "Give me creative fuel": ["idea-generating", "inspiring"],
  "Calm my brain": ["calming", "restorative"],
  "Make me want to make something": ["idea-generating", "useful"],
  "Show me people solving things": ["hopeful", "useful"],
  "Surprise me gently": ["strange", "beautiful"],
  "Take me somewhere beautiful": ["beautiful", "calming"],
  "Help me think differently": ["strange", "inspiring"]
};

export function signalMatchesMood(signal: Signal, moods: MoodNeed[]) {
  if (!moods.length) {
    return true;
  }

  const labels = new Set(moods.flatMap((mood) => moodNeedMap[mood]));
  return signal.moodLabels.some((label) => labels.has(label));
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value));
}

export function makeManualSignalId() {
  return `manual-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function buildGeneratedSpark(signal: Signal, count: number) {
  const tag = signal.tags[count % Math.max(signal.tags.length, 1)] ?? signal.category;
  const prompts = [
    `Sketch a quiet poster using the atmosphere of "${signal.title}".`,
    `Write a one-sentence invention inspired by ${tag}.`,
    `Save one material detail from this and turn it into a small object.`,
    `Turn this Signal into a manga panel with one clear emotional beat.`,
    `Design a weekend experiment that borrows the structure of this story.`
  ];

  return prompts[count % prompts.length];
}
