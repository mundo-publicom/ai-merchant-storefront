"use client";

import { create } from "zustand";
import { buildJoeTwin, buildNewTwin, SAMPLE_PRICE_LIST } from "./demo";
import type {
  Answers,
  BusinessTwin,
  Emphasis,
  NewBusinessDraft,
  PathKind,
  ScreenId,
  SearchMatch,
  UploadedFile,
} from "./types";

const ORDER: ScreenId[] = [
  "start",
  "find",
  "new-business",
  "processing",
  "profile",
  "questions",
  "plan",
  "preview",
];

type Store = {
  screen: ScreenId;
  direction: 1 | -1;
  path: PathKind | null;
  query: string;
  urls: string;
  match: SearchMatch | null;
  files: UploadedFile[];
  newDraft: NewBusinessDraft;
  twin: BusinessTwin | null;
  answers: Answers;
  questionIndex: number;
  emphasis: Emphasis;
  hiddenServiceIds: string[];
  heroPhotoIndex: number;
  generating: boolean;
  goTo: (screen: ScreenId) => void;
  back: () => void;
  setPath: (path: PathKind) => void;
  setQuery: (query: string) => void;
  setUrls: (urls: string) => void;
  setMatch: (match: SearchMatch | null) => void;
  addFiles: (files: UploadedFile[]) => void;
  removeFile: (id: string) => void;
  addSamplePriceList: () => void;
  setNewDraft: (patch: Partial<NewBusinessDraft>) => void;
  beginProcessing: () => void;
  resolveConflict: (id: string, optionId: string) => void;
  verifyFact: (path: string) => void;
  setAnswer: <K extends keyof Answers>(key: K, value: Answers[K]) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  setEmphasis: (emphasis: Emphasis) => void;
  toggleService: (id: string) => void;
  setHeroPhotoIndex: (index: number) => void;
  setGenerating: (generating: boolean) => void;
  reset: () => void;
};

const emptyDraft: NewBusinessDraft = {
  name: "",
  noNameYet: false,
  category: "",
  city: "",
  whatTheyDo: "",
  contact: "",
};

const emptyAnswers: Answers = {
  wantMoreOf: "",
  importantAreas: "",
  conversion: "",
  differentiator: "",
  emergency: "",
};

export const useStore = create<Store>((set, get) => ({
  screen: "start",
  direction: 1,
  path: null,
  query: "",
  urls: "",
  match: null,
  files: [],
  newDraft: emptyDraft,
  twin: null,
  answers: emptyAnswers,
  questionIndex: 0,
  emphasis: "emergency",
  hiddenServiceIds: [],
  heroPhotoIndex: 2,
  generating: false,

  goTo: (screen) => {
    const current = ORDER.indexOf(get().screen);
    const next = ORDER.indexOf(screen);
    set({ screen, direction: next >= current ? 1 : -1 });
  },

  back: () => {
    const { screen, path } = get();
    const map: Partial<Record<ScreenId, ScreenId>> = {
      find: "start",
      "new-business": "start",
      processing: path === "new" ? "new-business" : "find",
      profile: "processing",
      questions: "profile",
      plan: "questions",
      preview: "plan",
    };
    const prev = map[screen];
    if (prev) set({ screen: prev, direction: -1 });
  },

  setPath: (path) => set({ path }),
  setQuery: (query) => set({ query }),
  setUrls: (urls) => set({ urls }),
  setMatch: (match) => set({ match }),

  addFiles: (files) =>
    set((s) => ({
      files: [
        ...s.files,
        ...files.filter((f) => !s.files.some((x) => x.name === f.name)),
      ],
    })),

  removeFile: (id) => set((s) => ({ files: s.files.filter((f) => f.id !== id) })),

  addSamplePriceList: () =>
    set((s) => {
      if (s.files.some((f) => f.id === SAMPLE_PRICE_LIST.id)) return s;
      return { files: [...s.files, SAMPLE_PRICE_LIST] };
    }),

  setNewDraft: (patch) =>
    set((s) => ({ newDraft: { ...s.newDraft, ...patch } })),

  beginProcessing: () => {
    const { path, files, newDraft } = get();
    const twin =
      path === "new" ? buildNewTwin(newDraft) : buildJoeTwin(files);
    set({
      twin,
      screen: "processing",
      direction: 1,
      questionIndex: 0,
      emphasis: path === "new" ? "general" : "emergency",
    });
  },

  resolveConflict: (id, optionId) =>
    set((s) => {
      if (!s.twin) return s;
      const conflicts = s.twin.conflicts.map((c) =>
        c.id === id ? { ...c, resolvedOptionId: optionId } : c,
      );
      const saturday = s.twin.hours.saturday;
      const chosen = conflicts
        .find((c) => c.id === id)
        ?.options.find((o) => o.id === optionId);
      const attention = s.twin.attention.filter((a) => a.id !== id);
      return {
        twin: {
          ...s.twin,
          conflicts,
          attention,
          completeness: Math.min(96, s.twin.completeness + 3),
          hours: {
            ...s.twin.hours,
            saturday: chosen
              ? {
                  ...saturday,
                  value: chosen.label,
                  source: `${chosen.source} — merchant confirmed`,
                  merchantVerified: true,
                  needsConfirmation: false,
                  confidence: "high",
                }
              : saturday,
          },
        },
      };
    }),

  verifyFact: (key) =>
    set((s) => {
      if (!s.twin) return s;
      const twin = structuredClone(s.twin);
      if (key === "description" && twin.identity.description.value) {
        twin.identity.description.merchantVerified = true;
        twin.identity.description.needsConfirmation = false;
      }
      if (key === "license") {
        twin.credentials = twin.credentials.map((c) => ({
          ...c,
          merchantVerified: true,
          needsConfirmation: false,
          confidence: "high",
        }));
      }
      if (key === "phone") {
        twin.contact.phones = twin.contact.phones.map((p) => ({
          ...p,
          merchantVerified: true,
        }));
      }
      twin.attention = twin.attention.filter((a) => a.id !== key);
      twin.completeness = Math.min(96, twin.completeness + 2);
      return { twin };
    }),

  setAnswer: (key, value) =>
    set((s) => {
      const answers = { ...s.answers, [key]: value };
      let twin = s.twin;
      if (twin && key === "emergency") {
        twin = {
          ...twin,
          hours: {
            ...twin.hours,
            emergency: {
              ...twin.hours.emergency,
              value: value === "yes" ? "Yes — after-hours calls accepted" : "No — daytime only",
              source: "Owner",
              confidence: "high",
              merchantVerified: true,
              needsConfirmation: false,
              lastSeen: twin.hours.emergency.lastSeen,
            },
          },
          attention: twin.attention.filter((a) => a.id !== "emergency"),
          completeness: Math.min(96, twin.completeness + 2),
        };
      }
      if (twin && key === "conversion" && value) {
        const label =
          value === "call" ? "Call now" : value === "book" ? "Book" : "Request service";
        twin = {
          ...twin,
          sitePlan: {
            ...twin.sitePlan,
            primaryConversion: label,
            secondaryConversion: value === "call" ? "Request service" : "Call now",
          },
        };
      }
      if (twin && key === "wantMoreOf") {
        const map: Record<string, Emphasis> = {
          "Emergency calls": "emergency",
          "Drain cleaning": "drain",
          "Water heater work": "water-heater",
        };
        return { answers, twin, emphasis: map[value] ?? s.emphasis };
      }
      return { answers, twin };
    }),

  nextQuestion: () => set((s) => ({ questionIndex: s.questionIndex + 1 })),
  prevQuestion: () =>
    set((s) => ({ questionIndex: Math.max(0, s.questionIndex - 1) })),
  setEmphasis: (emphasis) => set({ emphasis }),
  toggleService: (id) =>
    set((s) => ({
      hiddenServiceIds: s.hiddenServiceIds.includes(id)
        ? s.hiddenServiceIds.filter((x) => x !== id)
        : [...s.hiddenServiceIds, id],
    })),
  setHeroPhotoIndex: (heroPhotoIndex) => set({ heroPhotoIndex }),
  setGenerating: (generating) => set({ generating }),
  reset: () =>
    set({
      screen: "start",
      direction: -1,
      path: null,
      query: "",
      urls: "",
      match: null,
      files: [],
      newDraft: emptyDraft,
      twin: null,
      answers: emptyAnswers,
      questionIndex: 0,
      emphasis: "emergency",
      hiddenServiceIds: [],
      heroPhotoIndex: 2,
      generating: false,
    }),
}));
