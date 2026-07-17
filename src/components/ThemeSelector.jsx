import { Check, Palette } from "lucide-react";
const options = [
  ["modern", "Modern", "Dark gradient and two-column projects"],
  ["minimalist", "Minimalist", "Clean light layout and single-column projects"],
  ["creative", "Creative", "Colorful cards with playful gradients"],
];
export default function ThemeSelector({ selectedTheme, onChange }) {
  return (
    <>
      {/* Question 9: Theme selector with three choices */}
      <div className="grid gap-3 md:grid-cols-3">
        {options.map(([value, label, description]) => {
          const active = selectedTheme === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => onChange(value)}
              className={`relative rounded-2xl border p-4 text-left transition ${active ? "border-indigo-500 bg-indigo-50 ring-4 ring-indigo-100" : "border-slate-200 bg-white hover:border-indigo-300"}`}
            >
              <div className="flex items-start justify-between">
                <Palette className="h-5 w-5 text-indigo-600" />
                {active && (
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-indigo-600 text-white">
                    <Check className="h-4 w-4" />
                  </span>
                )}
              </div>
              <h3 className="mt-4 font-black text-slate-900">{label}</h3>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {description}
              </p>
            </button>
          );
        })}
      </div>
    </>
  );
}
