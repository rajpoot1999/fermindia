export default function AdminPageHead({ title, sub, actions }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-[color:var(--fern-900)]">{title}</h1>
        {sub && <p className="text-sm text-[color:var(--muted)] mt-1">{sub}</p>}
      </div>
      {actions && <div className="flex gap-2 flex-wrap">{actions}</div>}
    </div>
  );
}
