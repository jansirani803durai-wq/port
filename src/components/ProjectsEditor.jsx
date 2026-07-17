import { Plus, Trash2 } from "lucide-react";
const empty = () => ({
  id: crypto.randomUUID(),
  title: "",
  description: "",
  url: "",
});
export default function ProjectsEditor({ projects, onChange }) {
  const update = (id, f, v) =>
    onChange(projects.map((p) => (p.id === id ? { ...p, [f]: v } : p)));
  return (
    <div className="space-y-4">
      {/* Question 6: Projects are stored as an array of objects */}
      {/* Question 7: Render each project using map() */}
      {projects.map((p, i) => (
        <article
          key={p.id}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-black">Project {i + 1}</h3>
            <button
              type="button"
              disabled={projects.length === 1}
              onClick={() => onChange(projects.filter((x) => x.id !== p.id))}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-rose-600 disabled:opacity-40"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          </div>
          <div className="grid gap-4">
            <input
              value={p.title}
              onChange={(e) => update(p.id, "title", e.target.value)}
              placeholder="Project title"
              className="field"
            />
            <textarea
              value={p.description}
              onChange={(e) => update(p.id, "description", e.target.value)}
              rows="4"
              placeholder="Project description"
              className="field resize-none"
            />
            <input
              type="url"
              value={p.url}
              onChange={(e) => update(p.id, "url", e.target.value)}
              placeholder="https://example.com"
              className="field"
            />
          </div>
        </article>
      ))}
      {/* Question 8: Add a new project dynamically */}
      <button
        type="button"
        onClick={() => onChange([...projects, empty()])}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50 px-5 py-4 font-black text-indigo-700"
      >
        <Plus className="h-5 w-5" />
        Add Another Project
      </button>
    </div>
  );
}
