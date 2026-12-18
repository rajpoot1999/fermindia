import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

/* -----------------------------------------------------------
 * Hero banner — rotating full-bleed photo hero
 * Images: Unsplash (replace with your own CDN URLs when ready)
 * ----------------------------------------------------------- */

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1800&q=80&auto=format&fit=crop',
    eyebrow: 'Residence · 047 · Mumbai',
    title: 'A home that holds you.',
    italic: 'holds you',
    sub: 'Interior design, furniture, installation — all from one team, under one roof.',
    tag: 'Full home interior',
  },
  {
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1800&q=80&auto=format&fit=crop',
    eyebrow: 'The Chef Kitchen · Bangalore',
    title: 'Kitchens that work as hard as you do.',
    italic: 'as hard as you do',
    sub: 'Modular kitchens built in our own 90,000 sq ft factory — 10-year warranty on every piece.',
    tag: 'Modular kitchen',
  },
  {
    img: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1800&q=80&auto=format&fit=crop',
    eyebrow: 'The Kyoto Bedroom · Pune',
    title: 'Bedrooms that end the day well.',
    italic: 'end the day well',
    sub: 'From wardrobes to lighting, every piece chosen for how you actually sleep.',
    tag: 'Bedroom design',
  },
];

const rooms = [
  { ic: 'bed',      n: 'Bedroom' },
  { ic: 'sofa',     n: 'Living' },
  { ic: 'utensils', n: 'Kitchen' },
  { ic: 'utensils', n: 'Dining' },
  { ic: 'droplet',  n: 'Bath' },
  { ic: 'office',   n: 'Office' },
];

export default function Hero() {
  const [idx, setIdx] = useState(0);

  // auto-rotate slides every 6 seconds
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);

  const s = slides[idx];

  return (
    <>
      <section className="relative overflow-hidden bg-[color:var(--fern-900)]">
        {/* -------- BACKGROUND SLIDES -------- */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out"
            style={{ opacity: i === idx ? 1 : 0 }}
          >
            <img
              src={slide.img}
              alt=""
              className="w-full h-full object-cover"
              loading={i === 0 ? 'eager' : 'lazy'}
            />
            {/* readability overlay — darker left to lighter right */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"/>
          </div>
        ))}

        {/* -------- CONTENT -------- */}
        <div className="relative max-w-7xl mx-auto px-5 md:px-8 pt-14 md:pt-24 pb-28 md:pb-40 min-h-[82vh] md:min-h-[88vh] flex flex-col justify-end md:justify-center">

          {/* Trust badge at top (small, elegant) */}
          <div className="absolute top-10 md:top-14 left-5 md:left-8 flex items-center gap-3">
            <div className="flex -space-x-2">
              {['#c5a06b','#8a5f3b','#5a6b4e'].map((c, i) => (
                <div key={i} className="w-7 h-7 rounded-full border-2 border-white/80" style={{background: c}}/>
              ))}
            </div>
            <div className="text-white">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(n => (
                  <Icon key={n} name="star" className="w-2.5 h-2.5 text-[color:var(--gold)]" stroke="none"/>
                ))}
                <span className="text-xs text-white ml-1 font-medium">4.8</span>
              </div>
              <div className="text-[10px] uppercase tracking-[.2em] text-white/60">4,286 homes</div>
            </div>
          </div>

          {/* Main text block */}
          <div className="max-w-2xl text-white">
            <div
              key={`eyebrow-${idx}`}
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[.3em] text-[color:var(--gold)] mb-6 fade-up"
            >
              <span className="w-8 h-px bg-[color:var(--gold)]"/>
              {s.eyebrow}
            </div>

            <h1
              key={`title-${idx}`}
              className="font-display font-normal text-[48px] md:text-[80px] lg:text-[96px] leading-[.98] tracking-[-0.02em] fade-up"
            >
              {s.title.split(s.italic)[0]}
              <span className="italic text-[color:var(--gold)]">{s.italic}</span>
              {s.title.split(s.italic)[1]}
            </h1>

            <p
              key={`sub-${idx}`}
              className="mt-7 text-white/80 text-base md:text-lg lg:text-xl leading-[1.55] max-w-xl fade-up font-light"
            >
              {s.sub}
            </p>

            {/* CTAs */}
            <div className="mt-9 md:mt-10 flex flex-wrap gap-3 items-center">
              <Link
                to="/book-consultation"
                className="group bg-[color:var(--gold)] hover:bg-[#9d7638] text-white px-7 py-4 rounded-md text-sm font-medium flex items-center gap-2.5 transition-all shadow-xl shadow-black/30"
              >
                Start your project
                <Icon name="arrow" className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
              </Link>
              <Link
                to="/ai-studio"
                className="group text-white hover:text-[color:var(--gold)] px-3 py-3 text-sm flex items-center gap-2 transition-colors"
              >
                <Icon name="play" className="w-3.5 h-3.5"/>
                Watch 90-second tour
              </Link>
            </div>

            {/* Tag chip below */}
            <div className="mt-10 inline-flex items-center gap-2 text-xs text-white/60">
              <Icon name="pin" className="w-3 h-3"/>
              Featured work:
              <span className="text-white/90">{s.tag}</span>
            </div>
          </div>

          {/* ---- Right side info card (desktop only, floats bottom-right) ---- */}
          <div className="hidden lg:block absolute right-8 bottom-32 w-[280px]">
            <div className="bg-white/[.07] border border-white/15 backdrop-blur-md rounded-xl p-5 text-white">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[.3em] text-[color:var(--gold)] font-semibold mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--gold)] animate-pulse"/>
                Now booking
              </div>
              <div className="text-sm text-white/90 leading-snug">
                Next consultations open for <span className="text-white font-medium">December 2026</span>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <div>
                  <div className="text-white/50">Avg. response</div>
                  <div className="text-white font-medium mt-0.5">Under 2 hours</div>
                </div>
                <div>
                  <div className="text-white/50">Delivery</div>
                  <div className="text-white font-medium mt-0.5">42–54 days</div>
                </div>
              </div>
            </div>
          </div>

          {/* ---- Slide dots + press at bottom ---- */}
          <div className="absolute bottom-10 left-5 md:left-8 right-5 md:right-8 flex items-end justify-between gap-6 flex-wrap">
            <div className="flex items-center gap-3">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Slide ${i+1}`}
                  className={`h-0.5 transition-all ${i === idx ? 'w-12 bg-[color:var(--gold)]' : 'w-6 bg-white/30 hover:bg-white/50'}`}
                />
              ))}
              <span className="text-[10px] uppercase tracking-[.3em] text-white/50 ml-3">
                {String(idx+1).padStart(2,'0')} <span className="text-white/30">/ {String(slides.length).padStart(2,'0')}</span>
              </span>
            </div>

            <div className="hidden md:flex items-center gap-7 text-white/50">
              <span className="text-[10px] uppercase tracking-[.3em]">As featured in</span>
              <span className="font-display italic text-base">AD India</span>
              <span className="tracking-[.15em] uppercase text-xs">Elle Decor</span>
              <span className="font-display italic text-base">Vogue</span>
              <span className="tracking-[.15em] uppercase text-xs">GQ India</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Room selector strip — clean, below hero ---- */}
      <section className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-5">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <div className="flex-shrink-0">
              <div className="text-[10px] uppercase tracking-[.3em] text-[color:var(--gold)] font-semibold">Start here</div>
              <div className="text-sm text-[color:var(--ink)] mt-1">What are you designing?</div>
            </div>

            <div className="flex-1 flex gap-2 overflow-x-auto scroll-x md:justify-end pb-1 md:pb-0 -mx-5 md:mx-0 px-5 md:px-0">
              {rooms.map(r => (
                <Link
                  to="/services"
                  key={r.n}
                  className="group flex items-center gap-2.5 px-4 py-2.5 border border-neutral-200 rounded-full hover:border-[color:var(--fern-700)] hover:bg-[color:var(--fern-50)] transition-all flex-shrink-0"
                >
                  <Icon name={r.ic} className="w-4 h-4 text-[color:var(--fern-800)]"/>
                  <span className="text-sm whitespace-nowrap">{r.n}</span>
                </Link>
              ))}
              <Link
                to="/ai-studio"
                className="flex items-center gap-2 px-4 py-2.5 bg-[color:var(--fern-800)] text-white rounded-full hover:bg-[color:var(--fern-700)] transition-all flex-shrink-0"
              >
                <Icon name="spark" className="w-4 h-4 text-[color:var(--gold)]"/>
                <span className="text-sm whitespace-nowrap">AI Studio</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}