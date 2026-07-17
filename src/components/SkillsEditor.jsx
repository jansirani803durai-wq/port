import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
export default function SkillsEditor({ skills, onChange }) {
  const [input, setInput] = useState("");
  const add = () => {
    const v = input.trim();
    if (!v) return;
    if (!skills.some((s) => s.toLowerCase() === v.toLowerCase()))
      onChange([...skills, v]);
    setInput("");
  };
  return (
    <div>
      {/* Question 4: Skill input and add button */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder="Example: React"
          className="field flex-1"
        />
        <button
          type="button"
          onClick={add}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 font-bold text-white"
        >
          <Plus className="h-5 w-5" />
          Add Skill
        </button>
      </div>
      {/* Question 5: Render skill list with map and remove button */}
      <div className="mt-5 flex flex-wrap gap-3">
        {skills.length === 0 ? (
          <p className="text-sm text-slate-400">No skills added yet.</p>
        ) : (
          skills.map((s, i) => (
            <div
              key={`${s}-${i}`}
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700"
            >
              <span>{s}</span>
              <button
                type="button"
                onClick={() => onChange(skills.filter((_, x) => x !== i))}
                className="rounded-full p-1 text-rose-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
