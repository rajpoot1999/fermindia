import { useState } from 'react';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { TESTIMONIALS } from '../data/content.js';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((i + 1) % TESTIMONIALS.length);
  const prev = () => setI((i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const t = TESTIMONIALS[i];

  return (
    <section className="py-20 md:py-28 bg-[color:var(--fern-800)] text-white relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-20" />
      <div className="max-w-5xl mx-auto px-4 md:px-6 relative text-center">
        <SectionHead eyebrow="Customer Love" title="What homeowners say." align="center" theme="light" />
        <div className="mt-12 text-2xl md:text-4xl font-display leading-snug italic text-white/95">
          "{t.text}"
        </div>
        <div className="mt-8">
          <div className="font-medium">{t.name}</div>
          <div className="text-sm text-white/60">{t.city}</div>
        </div>
        <div className="mt-10 flex items-center justify-center gap-3">
          <button onClick={prev} className="w-11 h-11 rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center">
            <Icon name="chevLeft" />
          </button>
          <div className="flex gap-1.5">
            {TESTIMONIALS.map((_, x) => (
              <button
                key={x}
                onClick={() => setI(x)}
                className={`h-1.5 rounded-full transition-all ${x === i ? 'w-8 bg-[color:var(--gold)]' : 'w-1.5 bg-white/30'}`}
              />
            ))}
          </div>
          <button onClick={next} className="w-11 h-11 rounded-full border border-white/20 hover:bg-white/10 flex items-center justify-center">
            <Icon name="chevRight" />
          </button>
        </div>
      </div>
    </section>
  );
}
