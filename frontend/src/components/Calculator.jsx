import { useState, useMemo } from 'react';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

export default function Calculator() {
  const [prop, setProp] = useState('2 BHK');
  const [area, setArea] = useState(900);
  const [kitchen, setKitchen] = useState('Modular');
  const [tier, setTier] = useState('Premium');

  const multipliers = useMemo(() => ({ '1 BHK': 1, '2 BHK': 1.6, '3 BHK': 2.2, Villa: 3.4 }), []);
  const tiers = { Essential: 1, Premium: 1.5, Luxe: 2.3 };

  const base = Math.round(
    area * 1250 * multipliers[prop] * tiers[tier] +
    (kitchen === 'Modular' ? 150000 : kitchen === 'Chef' ? 350000 : 0)
  );

  const breakdown = [
    { k: 'Modular kitchen',         v: Math.round(base * 0.22) },
    { k: 'Wardrobes & storage',     v: Math.round(base * 0.26) },
    { k: 'Living & dining',         v: Math.round(base * 0.18) },
    { k: 'Bedrooms',                v: Math.round(base * 0.16) },
    { k: 'False ceiling + civil',   v: Math.round(base * 0.10) },
    { k: 'Lighting & decor',        v: Math.round(base * 0.08) },
  ];

  return (
    <section id="calculator" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHead
          eyebrow="Smart Budget Calculator"
          title="Know what your interior will cost — in under a minute."
          sub="An indicative estimate based on your home, finishes, and requirements. Final quotation after site measurement."
        />
        <div className="mt-12 grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 bg-[color:var(--sand-50)] rounded-2xl p-6 md:p-8">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Property type</label>
                <div className="mt-2 grid grid-cols-4 gap-1">
                  {Object.keys(multipliers).map((x) => (
                    <button key={x} onClick={() => setProp(x)} className={`py-2 text-xs rounded-md border ${prop === x ? 'bg-[color:var(--fern-800)] text-white border-[color:var(--fern-800)]' : 'bg-white border-neutral-200'}`}>
                      {x}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Carpet area ({area} sq ft)</label>
                <input type="range" min="400" max="4000" step="50" value={area} onChange={(e) => setArea(+e.target.value)} className="w-full mt-4 accent-[color:var(--fern-800)]" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Kitchen</label>
                <div className="mt-2 grid grid-cols-3 gap-1">
                  {['Basic', 'Modular', 'Chef'].map((x) => (
                    <button key={x} onClick={() => setKitchen(x)} className={`py-2 text-xs rounded-md border ${kitchen === x ? 'bg-[color:var(--fern-800)] text-white border-[color:var(--fern-800)]' : 'bg-white border-neutral-200'}`}>
                      {x}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Finish tier</label>
                <div className="mt-2 grid grid-cols-3 gap-1">
                  {Object.keys(tiers).map((x) => (
                    <button key={x} onClick={() => setTier(x)} className={`py-2 text-xs rounded-md border ${tier === x ? 'bg-[color:var(--fern-800)] text-white border-[color:var(--fern-800)]' : 'bg-white border-neutral-200'}`}>
                      {x}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-5">
              <label className="text-xs uppercase tracking-widest text-[color:var(--muted)] flex flex-col">
                Furniture preferences
                <select className="mt-2 px-3 py-2.5 rounded-md border border-neutral-200 bg-white text-sm normal-case">
                  <option>Full furniture package</option>
                  <option>Only modular</option>
                  <option>Modular + sofa + beds</option>
                </select>
              </label>
              <label className="text-xs uppercase tracking-widest text-[color:var(--muted)] flex flex-col">
                Timeline
                <select className="mt-2 px-3 py-2.5 rounded-md border border-neutral-200 bg-white text-sm normal-case">
                  <option>Standard (6–8 weeks)</option>
                  <option>Express (4 weeks)</option>
                  <option>Flexible</option>
                </select>
              </label>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-[color:var(--fern-900)] text-white rounded-2xl p-6 md:p-8 h-full">
              <div className="text-xs uppercase tracking-widest text-white/60">Estimated project cost</div>
              <div className="font-display text-4xl md:text-5xl mt-2 text-[color:var(--gold)]">
                ₹{(base / 100000).toFixed(1)}L<span className="text-sm text-white/50 ml-2">indicative</span>
              </div>
              <div className="mt-6 space-y-3">
                {breakdown.map((r) => (
                  <div key={r.k}>
                    <div className="flex justify-between text-xs">
                      <span className="text-white/75">{r.k}</span>
                      <span className="text-white">₹{(r.v / 1000).toFixed(0)}k</span>
                    </div>
                    <div className="mt-1 h-1.5 bg-white/10 rounded">
                      <div className="h-full bg-[color:var(--gold)] rounded" style={{ width: `${(r.v / base) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-7 w-full bg-white text-[color:var(--fern-900)] py-3 rounded-md text-sm font-medium flex items-center justify-center gap-2 hover:bg-[color:var(--gold)] hover:text-white transition">
                Lock this estimate & book consultation <Icon name="arrow" className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-white/50 mt-3">Final quotation is based on site measurements and material selections.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
