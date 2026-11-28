import { create } from "zustand";
import { DEFAULT_WEIGHTS } from "./engine";
import { SNAPSHOT_RATES } from "./rates";
import { DEMO_CATEGORY, DEMO_COMPETITORS, DEMO_MARKETS, DEMO_PRODUCTS, DEMO_REVIEWS } from "./sample";
import type { Filters, Project, RateBook, Weights } from "./types";

export type ChatMessage = { role: "user" | "assistant"; text: string; evidence?: string[] };

const demo: Project = {
  id: "demo-headphones",
  name: "Wireless headphones · demonstration",
  category: DEMO_CATEGORY,
  description: "Desk already loaded with the bundled headphones catalog so the demo is not an empty screen.",
  countries: DEMO_MARKETS,
  competitors: DEMO_COMPETITORS,
  keywords: "wireless headphones",
  researchTypes: [
    "Price comparison",
    "Customer review analysis",
    "Product feature comparison",
    "Market opportunity analysis",
    "Competitor analysis",
  ],
  createdAt: "2026-11-20T00:00:00.000Z",
  dataMode: "demonstration",
  provenance:
    "Bundled demonstration data, not a live crawl. Prices, ratings, and reviews were prepared for this product demo. Listed review counts are catalog figures. Sentiment uses only the written reviews stored in the project.",
  products: DEMO_PRODUCTS,
  reviews: DEMO_REVIEWS,
  excludedIds: [],
};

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
  projects: [demo],
  activeId: demo.id,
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
