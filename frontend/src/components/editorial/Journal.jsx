import { Link } from 'react-router-dom';
import RoomImg from '../RoomImg.jsx';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const feature = {
  tag:'Guide · 8 min read',
  t:'How to plan a modular kitchen that lasts fifteen years.',
  excerpt:'Materials, hardware, finishes — the choices that make the difference. A primer from our principal kitchen designer.',
  palette:['#eaddc1','#7b7055','#1c1c1c'],
  vibe:'kitchen',
};

const sides = [
  { tag:'Trend · 6 min',      t:'Japandi, explained — and how to pull it off in India.', palette:['#f3ead7','#8a7a5c','#2a2a2a'], vibe:'living' },
  { tag:'Case study · 10 min',t:'Inside a four-bedroom Prestige home we delivered in fifty-four days.', palette:['#e4d9bf','#4b5d4f','#2a3a2b'], vibe:'living' },
  { tag:'Materials · 9 min',  t:'Solid wood vs engineered wood — an honest take.', palette:['#efe2c9','#6b4a2c','#1f2a24'], vibe:'bedroom' },
];

export default function Journal() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <div>
            <div className="font-display font-light text-6xl md:text-7xl text-[color:var(--muted)] leading-none mb-4">05</div>
            <div className="editorial-overline mb-3">The journal</div>
            <h2 className="font-display font-light text-[32px] md:text-[52px] leading-[1.05] tracking-[-.01em]">Notes from the <em>studio.</em></h2>
          </div>
          <Link to="/blog" className="hidden md:inline link-line text-[12.5px] tracking-[.15em] uppercase self-end">Read all →</Link>
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-10">
          <article className="md:col-span-7">
            <Link to={`/blog/${toSlug(feature.t)}`} className="block group">
              <div className="aspect-[16/11] overflow-hidden">
                <RoomImg palette={feature.palette} vibe={feature.vibe}/>
              </div>
              <div className="mt-5">
                <div className="editorial-overline mb-2">{feature.tag}</div>
                <h3 className="font-display font-light text-[28px] md:text-[36px] leading-[1.15] tracking-[-.01em]">{feature.t}</h3>
                <p className="mt-3 text-[color:var(--ink-2)] max-w-lg leading-[1.75]">{feature.excerpt}</p>
              </div>
            </Link>
          </article>

          <div className="md:col-span-5 space-y-10">
            {sides.map((s,i) => (
              <article key={i}>
                <Link to={`/blog/${toSlug(s.t)}`} className="grid grid-cols-[1fr_120px] md:grid-cols-[1fr_140px] gap-5 items-start group">
                  <div>
                    <div className="editorial-overline mb-2">{s.tag}</div>
                    <h3 className="font-display font-light text-xl md:text-2xl leading-[1.2] tracking-[-.01em]">{s.t}</h3>
                  </div>
                  <div className="aspect-square overflow-hidden">
                    <RoomImg palette={s.palette} vibe={s.vibe}/>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
