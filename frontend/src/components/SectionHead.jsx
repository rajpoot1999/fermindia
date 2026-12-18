export default function SectionHead({ eyebrow, title, sub, align = 'left', theme = 'dark' }) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[.3em] text-[color:var(--gold)] font-medium">
        <span className="w-6 h-px bg-[color:var(--gold)]" />
        {eyebrow}
      </div>
      <h2 className={`font-display text-3xl md:text-5xl mt-4 ${theme === 'dark' ? 'text-[color:var(--fern-900)]' : 'text-white'}`}>
        {title}
      </h2>
      {sub && (
        <p className={`mt-4 text-base md:text-lg ${theme === 'dark' ? 'text-[color:var(--muted)]' : 'text-white/70'}`}>
          {sub}
        </p>
      )}
    </div>
  );
}
