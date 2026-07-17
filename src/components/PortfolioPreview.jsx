import {
  ArrowLeft,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
/* Question 12: Theme-based CSS classes */
const styles = {
  modern: {
    wrapper: "preview-modern",
    hero: "border-white/10 bg-white/5",
    badge: "border-cyan-300/20 bg-cyan-300/10 text-cyan-200",
    skill: "border-white/10 bg-white/10 text-white",
    project: "border-white/10 bg-white/[.07] text-white",
    muted: "text-slate-300",
    accent: "text-cyan-300",
    button: "bg-cyan-400 text-slate-950",
  },
  minimalist: {
    wrapper: "preview-minimalist",
    hero: "border-slate-200 bg-white",
    badge: "border-slate-300 bg-slate-100 text-slate-700",
    skill: "border-slate-200 bg-white text-slate-800",
    project: "border-slate-200 bg-white text-slate-900",
    muted: "text-slate-600",
    accent: "text-indigo-700",
    button: "bg-slate-900 text-white",
  },
  creative: {
    wrapper: "preview-creative",
    hero: "border-violet-200 bg-white/65",
    badge: "border-fuchsia-300 bg-fuchsia-100 text-fuchsia-700",
    skill: "border-violet-200 bg-white/70 text-violet-950",
    project: "border-rose-200 bg-white/70 text-violet-950",
    muted: "text-violet-800/75",
    accent: "text-fuchsia-700",
    button: "bg-fuchsia-600 text-white",
  },
};
/* Question 11: PortfolioPreview component */
export default function PortfolioPreview({
  portfolioData,
  selectedTheme,
  onBack,
}) {
  const t = styles[selectedTheme] || styles.modern;
  const { personalInfo, skills, projects } = portfolioData;
  const downloadPortfolio = () => {
  window.print();
  };
  const valid = projects.filter((p) => p.title || p.description || p.url);
  /* Question 16: Modern/Creative use two columns; Minimalist uses one */
  const layout =
    selectedTheme === "minimalist"
      ? "grid-cols-1"
      : "grid-cols-1 md:grid-cols-2";
  return (
    <div className={`min-h-screen ${t.wrapper}`}>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className={`mb-6 inline-flex items-center gap-2 rounded-2xl px-5 py-3 font-black ${t.button}`}
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Form
        </button>
        <button
    type="button"
    onClick={downloadPortfolio}
    className="mobile-small-button inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-black text-white transition hover:bg-emerald-600"
  >
    <Download className="h-5 w-5" />

    Download Portfolio
  </button>
        <main>
          {/* Question 13: Hero section */}
          <section
            className={`rounded-[2rem] border p-6 sm:p-10 lg:p-14 ${t.hero}`}
          >
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-black uppercase tracking-[.18em] ${t.badge}`}
            >
              <Sparkles className="h-4 w-4" />
              {selectedTheme} portfolio
            </span>
            <h1 className="mt-8 text-4xl font-black sm:text-6xl lg:text-7xl">
              {personalInfo.name || "Your Name"}
            </h1>
            <h2 className={`mt-4 text-xl font-bold sm:text-2xl ${t.accent}`}>
              {personalInfo.title || "Your Professional Title"}
            </h2>
            <p
              className={`mt-6 max-w-3xl text-base leading-8 sm:text-lg ${t.muted}`}
            >
              {personalInfo.bio || "Add a professional bio in the form."}
            </p>
            <div className={`mt-8 flex flex-wrap gap-4 text-sm ${t.muted}`}>
              {personalInfo.email && (
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  {personalInfo.email}
                </a>
              )}
              {personalInfo.phone && (
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="inline-flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  {personalInfo.phone}
                </a>
              )}
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              )}
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              )}
            </div>
          </section>
          {/* Question 14: Skills section */}
          <section className="py-16">
            <p className={`font-black uppercase tracking-[.2em] ${t.accent}`}>
              Skills
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Technologies and strengths
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {skills.length ? (
                skills.map((s, i) => (
                  <div
                    key={`${s}-${i}`}
                    className={`rounded-2xl border p-5 text-center font-black ${t.skill}`}
                  >
                    {s}
                  </div>
                ))
              ) : (
                <p className={`col-span-full ${t.muted}`}>
                  Add skills in the form.
                </p>
              )}
            </div>
          </section>
          {/* Question 15: Projects section */}
          <section className="pb-16">
            <p className={`font-black uppercase tracking-[.2em] ${t.accent}`}>
              Projects
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Selected work
            </h2>
            <div className={`mt-8 grid gap-5 ${layout}`}>
              {valid.length ? (
                valid.map((p) => (
                  <article
                    key={p.id}
                    className={`rounded-3xl border p-6 ${t.project}`}
                  >
                    <h3 className="text-2xl font-black">
                      {p.title || "Untitled Project"}
                    </h3>
                    <p className={`mt-4 leading-7 ${t.muted}`}>
                      {p.description || "No description provided."}
                    </p>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`mt-6 inline-flex items-center gap-2 font-black ${t.accent}`}
                      >
                        View Project
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </article>
                ))
              ) : (
                <p className={t.muted}>Add project details in the form.</p>
              )}
            </div>
          </section>
        </main>
        {/* Question 17: Contact information footer */}
        {/* Question 18: All sections use automatic theme styling */}
        <footer className={`border-t py-8 text-sm ${t.muted}`}>
          <div className="flex flex-col justify-between gap-3 sm:flex-row">
            <p>
              © {new Date().getFullYear()}{" "}
              {personalInfo.name || "Portfolio Owner"}
            </p>
            <p>Contact: {personalInfo.email || "Add your email"}</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
