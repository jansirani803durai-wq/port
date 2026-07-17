import { useState } from "react";
import { Eye, Sparkles } from "lucide-react";
import FormSection from "./components/FormSection";
import PortfolioPreview from "./components/PortfolioPreview";
import ProjectsEditor from "./components/ProjectsEditor";
import SkillsEditor from "./components/SkillsEditor";
import ThemeSelector from "./components/ThemeSelector";
/* Question 2 – Main Portfolio State */ const initial = {
  personalInfo: {
    name: "",
    title: "",
    bio: "",
    email: "",
    phone: "",
    github: "",
    linkedin: "",
  },
  skills: [],
  projects: [{ id: crypto.randomUUID(), title: "", description: "", url: "" }],
};
export default function App() {
  /* Question 2: Main state for personal info, skills and projects */ const [
    data,
    setData,
  ] = useState(initial);
  /* Question 9: Theme selector state */ const [
    selectedTheme,
    setSelectedTheme,
  ] = useState("modern");
  /* Question 10: Conditional rendering state */ const [
    isEditing,
    setIsEditing,
  ] = useState(true);
  const updateInfo = (field, value) =>
    setData((c) => ({
      ...c,
      personalInfo: { ...c.personalInfo, [field]: value },
    }));
  /* Questions 10, 11 and 12: Show PortfolioPreview with theme props */
  if (!isEditing)
    return (
      <PortfolioPreview
        portfolioData={data}
        selectedTheme={selectedTheme}
        onBack={() => setIsEditing(true)}
      />
    );
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#eef2ff,_transparent_35%),linear-gradient(#f8fafc,#eef2f7)]">
      <header className="border-b border-slate-200 bg-white/85">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-5 sm:px-6 lg:px-8">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-indigo-600 text-white">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-black sm:text-2xl">
              Portfolio Generator
            </h1>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-indigo-600">
              Day 75 React Project
            </p>
          </div>
        </div>
      </header>
      {/* Question 19: Responsive layout for 330px, 770px and desktop */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <section className="mb-8 rounded-[2rem] bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-2xl sm:p-10">
          <p className="text-xs font-black uppercase tracking-[.2em] text-indigo-100">
            Build your professional presence
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-black sm:text-5xl">
            Enter your details, choose a theme, and generate your portfolio.
          </h2>
          <p className="mt-5 max-w-2xl leading-7 text-indigo-100">
            Add personal information, skills, projects, and contact details.
          </p>
        </section>
        <div className="grid gap-6">
          {/* Question 3: Personal information form */}
          <FormSection
            title="Personal Information"
            description="Enter details for your portfolio hero and footer."
          >
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["name", "Full name", "text"],
                ["title", "Professional title", "text"],
                ["email", "Email address", "email"],
                ["phone", "Phone number", "text"],
                ["github", "GitHub profile URL", "url"],
                ["linkedin", "LinkedIn profile URL", "url"],
              ].map(([f, p, t]) => (
                <input
                  key={f}
                  type={t}
                  value={data.personalInfo[f]}
                  onChange={(e) => updateInfo(f, e.target.value)}
                  placeholder={p}
                  className="field"
                />
              ))}
            </div>
            <textarea
              value={data.personalInfo.bio}
              onChange={(e) => updateInfo("bio", e.target.value)}
              placeholder="Write a short professional bio"
              rows="5"
              className="field mt-4 resize-none"
            />
          </FormSection>
          {/* Questions 4 and 5: Add, map and remove skills */}
          <FormSection
            title="Skills"
            description="Add and remove skills dynamically."
          >
            <SkillsEditor
              skills={data.skills}
              onChange={(skills) => setData((c) => ({ ...c, skills }))}
            />
          </FormSection>
          {/* Questions 6, 7 and 8: Dynamic projects with add and remove */}
          <FormSection
            title="Projects"
            description="Add, update, and remove projects dynamically."
          >
            <ProjectsEditor
              projects={data.projects}
              onChange={(projects) => setData((c) => ({ ...c, projects }))}
            />
          </FormSection>
          {/* Question 9: Theme selector state */}
          <FormSection
            title="Theme Selector"
            description="Choose Modern, Minimalist, or Creative."
          >
            <ThemeSelector
              selectedTheme={selectedTheme}
              onChange={setSelectedTheme}
            />
          </FormSection>
          {/* Question 20: Generate portfolio and final test */}
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5 text-lg font-black text-white shadow-xl"
          >
            <Eye className="h-6 w-6" />
            Generate Portfolio
          </button>
        </div>
      </main>
    </div>
  );
}
