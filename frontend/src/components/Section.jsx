// Shared heading and spacing so every homepage section looks consistent.
export default function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="container-page py-12">
      <h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

export function EmptyState({ children }) {
  return <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">{children}</p>
}
