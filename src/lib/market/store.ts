import { create } from "zustand";
import { DEFAULT_WEIGHTS } from "./engine";
import { SNAPSHOT_RATES } from "./rates";
import type { Filters, Project, RateBook, Weights } from "./types";

export type ChatMessage = { role: "user" | "assistant"; text: string; evidence?: string[] };

export type MarketState = {
  projects: Project[];
  activeId: string;
  filters: Filters;
  weights: Weights;
  rates: RateBook;
  comparisonCurrency: string;
  theme: "dark" | "light";
  threads: Record<string, ChatMessage[]>;
  setActive: (id: string) => void;
  setFilters: (filters: Partial<Filters>) => void;
  setWeights: (weights: Weights) => void;
  setRates: (rates: RateBook) => void;
  setCurrency: (currency: string) => void;
  setTheme: (theme: "dark" | "light") => void;
  addProject: (project: Project) => void;
  removeProject: (id: string) => void;
  toggleExclude: (productId: string) => void;
  saveStrategy: (text: string) => void;
  pushMessage: (message: ChatMessage) => void;
  clearThread: () => void;
  hydrate: (partial: Partial<MarketState>) => void;
};

export const useMarket = create<MarketState>((set) => ({
  projects: [],
  activeId: "",
  filters: { market: "All", competitor: "All" },
  weights: DEFAULT_WEIGHTS,
  rates: SNAPSHOT_RATES,
  comparisonCurrency: "USD",
  theme: "dark",
  threads: {},
  setActive: (id) => set({ activeId: id, filters: { market: "All", competitor: "All" } }),
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  setWeights: (weights) => set({ weights }),
  setRates: (rates) => set({ rates }),
  setCurrency: (comparisonCurrency) => set({ comparisonCurrency }),
  setTheme: (theme) => set({ theme }),
  addProject: (project) =>
    set((state) => ({
      projects: [project, ...state.projects],
      activeId: project.id,
      filters: { market: "All", competitor: "All" },
    })),
  removeProject: (id) =>
    set((state) => {
      const projects = state.projects.filter((project) => project.id !== id);
      const threads = { ...state.threads };
      delete threads[id];
      return {
        projects,
        threads,
        activeId: state.activeId === id ? (projects[0]?.id ?? "") : state.activeId,
      };
    }),
  toggleExclude: (productId) =>
    set((state) => ({
      projects: state.projects.map((project) => {
        if (project.id !== state.activeId) return project;
        const excludedIds = project.excludedIds.includes(productId)
          ? project.excludedIds.filter((item) => item !== productId)
          : [...project.excludedIds, productId];
        return { ...project, excludedIds };
      }),
    })),
  saveStrategy: (text) =>
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === state.activeId ? { ...project, aiStrategy: text, aiStrategyAt: new Date().toISOString() } : project,
      ),
    })),
  pushMessage: (message) =>
    set((state) => {
      const prior = state.threads[state.activeId] ?? [];
      return { threads: { ...state.threads, [state.activeId]: [...prior, message].slice(-30) } };
    }),
  clearThread: () =>
    set((state) => ({ threads: { ...state.threads, [state.activeId]: [] } })),
  hydrate: (partial) =>
    set((state) => ({
      ...state,
      ...partial,
      projects: partial.projects?.length ? partial.projects : state.projects,
      activeId:
        partial.activeId && (partial.projects ?? state.projects).some((project) => project.id === partial.activeId)
          ? partial.activeId
          : (partial.projects?.[0]?.id ?? state.activeId),
    })),
}));

export const STORAGE_KEY = "marketmind-v1";
