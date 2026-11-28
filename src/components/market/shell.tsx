import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bot,
  Compass,
  FolderOpen,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Moon,
  Plus,
  Scale,
  Settings,
  Sparkles,
  Sun,
  Table2,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { STORAGE_KEY, useMarket, type MarketState } from "@/lib/market/store";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/research", label: "New Research", icon: Plus },
  { to: "/compare", label: "Competitor Comparison", icon: Scale },
  { to: "/reviews", label: "Review Insights", icon: MessageSquareText },
  { to: "/features", label: "Product Feature Analysis", icon: Table2 },
  { to: "/opportunities", label: "Market Opportunities", icon: Compass },
  { to: "/strategy", label: "AI Strategy Generator", icon: Sparkles },
  { to: "/assistant", label: "AI Research Assistant", icon: Bot },
  { to: "/saved", label: "Saved Research", icon: FolderOpen },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const theme = useMarket((state) => state.theme);
  const setTheme = useMarket((state) => state.setTheme);
  const projects = useMarket((state) => state.projects);
  const activeId = useMarket((state) => state.activeId);
  const setActive = useMarket((state) => state.setActive);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as Partial<MarketState>;
        const projectsOk =
          Array.isArray(data.projects) &&
          data.projects.every(
            (project) => project && Array.isArray(project.products) && Array.isArray(project.reviews) && typeof project.id === "string",
          );
        if (projectsOk) useMarket.getState().hydrate(data);
      }
    } catch {
      /* keep the bundled demonstration project */
    }
    return useMarket.subscribe((state) => {
      const payload = {
        projects: state.projects,
        activeId: state.activeId,
        filters: state.filters,
        weights: state.weights,
        rates: state.rates,
        comparisonCurrency: state.comparisonCurrency,
        theme: state.theme,
        threads: state.threads,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const active = projects.find((project) => project.id === activeId);

  return (
    <div className="flex min-h-screen bg-bg text-fg">
      {open ? (
        <button
          type="button"
          className="no-print fixed inset-0 z-30 bg-fg/40 lg:hidden"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      ) : null}
      <aside
        className={cn(
          "no-print fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-border bg-surface transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-4 py-4">
          <Link to="/" className="block" onClick={() => setOpen(false)}>
            <span className="font-display text-xl text-fg">MarketMind</span>
            <span className="mt-0.5 block text-xs tracking-wide text-muted uppercase">AI research desk</span>
          </Link>
          <button type="button" className="grid size-11 place-items-center lg:hidden" onClick={() => setOpen(false)} aria-label="Close">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-2 pb-4">
          {NAV.map((item) => {
            const Icon = item.icon;
            const on = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-11 items-center gap-2 rounded-md px-3 text-sm",
                  on ? "bg-primary text-primary-fg" : "text-fg hover:bg-surface-2",
                )}
              >
                <Icon className="size-4 shrink-0" aria-hidden />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-border bg-bg/95 px-4 py-3 backdrop-blur">
          <button type="button" className="grid size-11 place-items-center lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="size-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{active ? active.name : "No research open"}</p>
            <p className="truncate text-xs text-muted">
              {active
                ? active.dataMode === "demonstration"
                  ? "Demonstration dataset"
                  : active.dataMode === "web_research"
                    ? "Web research"
                    : "Imported CSV"
                : "Start a research project"}
            </p>
          </div>
          {projects.length ? (
            <select
              className="min-h-11 max-w-full rounded-md border border-border bg-surface px-2 text-sm"
              value={activeId}
              onChange={(event) => setActive(event.target.value)}
              aria-label="Open research project"
            >
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          ) : null}
          <button
            type="button"
            className="grid size-11 place-items-center rounded-md border border-border bg-surface"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </header>
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-5 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
