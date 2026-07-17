export default function FormSection({ title, description, children }) {
  return (
    <section className="form-card rounded-3xl p-5 sm:p-7">
      <div className="mb-5">
        <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}
