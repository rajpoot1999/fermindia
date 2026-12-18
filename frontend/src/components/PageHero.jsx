import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function PageHero({ eyebrow, title, sub, crumbs = [], children }) {
  return (
    <section className="bg-[color:var(--fern-900)] text-white relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-6 pt-10 pb-16 md:pt-14 md:pb-20">
        {crumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-xs text-white/60 mb-6 flex-wrap">
            <Link to="/" className="hover:text-white">Home</Link>
            {crumbs.map((c, i) => (
              <span key={i} className="flex items-center gap-2">
                <Icon name="chevRight" className="w-3 h-3" />
                {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[.3em] text-[color:var(--gold)] font-medium">
            <span className="w-6 h-px bg-[color:var(--gold)]" />
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 leading-tight max-w-3xl">{title}</h1>
        {sub && <p className="text-white/70 mt-5 text-base md:text-lg max-w-2xl">{sub}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
