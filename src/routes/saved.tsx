import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Empty, Panel } from "@/components/market/kit";
import { Shell } from "@/components/market/shell";
import { useMarket } from "@/lib/market/store";

export const Route = createFileRoute("/saved")({ component: SavedPage });

function SavedPage() {
  const projects = useMarket((state) => state.projects);
  const setActive = useMarket((state) => state.setActive);
  const removeProject = useMarket((state) => state.removeProject);
  const navigate = useNavigate();
  return (
    <Shell>
      <header>
        <h1 className="font-display text-3xl text-fg">Saved research</h1>
        <p className="mt-1 max-w-3xl text-muted">Projects stay in this browser. They are not in a shared database.</p>
      </header>
      {!projects.length ? (
        <Empty title="Nothing saved" body="Run a research pass. If you cleared storage, the demonstration project will return on the next fresh load only when nothing is saved." />
      ) : (
        <ul className="flex flex-col gap-3">
          {projects.map((project) => (
            <li key={project.id}>
              <Panel>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl">{project.name}</h2>
                    <p className="mt-1 text-sm text-muted">
                      {project.dataMode === "demonstration" ? "Demonstration" : project.dataMode === "web_research" ? "Web research" : "Imported"} · {project.category} · {project.products.length} listings · {project.reviews.length} reviews · {project.createdAt.slice(0, 10)}
                    </p>
                    <p className="mt-2 max-w-2xl text-sm">{project.description || project.provenance}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="min-h-11 rounded-md bg-primary px-3 text-sm font-semibold text-primary-fg"
                      onClick={() => {
                        setActive(project.id);
                        void navigate({ to: "/" });
                      }}
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      className="min-h-11 rounded-md border border-border px-3 text-sm"
                      onClick={() => removeProject(project.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </Panel>
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}
