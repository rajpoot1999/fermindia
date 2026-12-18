import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import FurnitureImg from '../components/FurnitureImg.jsx';
import { PRODUCTS } from '../data/content.js';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const fabrics = [
  { n:'Forest linen',   c:'#5a6b4e', price:0 },
  { n:'Ivory bouclé',   c:'#e8e2d1', price:4000 },
  { n:'Charcoal wool',  c:'#3a3a3a', price:8000 },
  { n:'Rust velvet',    c:'#a8502a', price:12000 },
  { n:'Mushroom linen', c:'#8a7a5c', price:2000 },
  { n:'Navy wool',      c:'#1f2a44', price:8000 },
];

const woods = [
  { n:'Natural oak',   c:'#c5a06b', price:0 },
  { n:'Walnut stain',  c:'#6b4a2c', price:3000 },
  { n:'Teak',          c:'#8a5f3b', price:6000 },
  { n:'Ebony',         c:'#2a2419', price:4000 },
];

const sizes = [
  { n:'2-seater', dims:'180 cm', priceDelta:-12000 },
  { n:'3-seater', dims:'210 cm', priceDelta:0 },
  { n:'L-shape',  dims:'260 × 180 cm', priceDelta:28000 },
];

const legs = [
  { n:'Tapered wood', price:0 },
  { n:'Brass',        price:4500 },
  { n:'Matte black',  price:2000 },
];

export default function ProductCustomizerPage() {
  const { productSlug } = useParams();
  const product = PRODUCTS.find(p => toSlug(p.name) === productSlug) || PRODUCTS[0];

  const [fab, setFab]   = useState(fabrics[0]);
  const [wood, setWood] = useState(woods[0]);
  const [size, setSize] = useState(sizes[1]);
  const [leg, setLeg]   = useState(legs[0]);

  const total = useMemo(() => {
    return product.price + fab.price + wood.price + size.priceDelta + leg.price;
  }, [product, fab, wood, size, leg]);

  return (
    <>
      <div className="bg-[color:var(--paper-2)]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-3 text-xs text-[color:var(--muted)] flex items-center gap-2 overflow-x-auto scroll-x">
          <Link to="/" className="hover:text-[color:var(--ink)]">Home</Link>
          <span>·</span>
          <Link to="/shop" className="hover:text-[color:var(--ink)]">Shop</Link>
          <span>·</span>
          <Link to={`/shop/${toSlug(product.name)}`} className="hover:text-[color:var(--ink)]">{product.name}</Link>
          <span>·</span>
          <span className="text-[color:var(--ink)]">Customise</span>
        </div>
      </div>

      <section className="py-10 md:py-16">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="editorial-overline mb-4">Customisation studio</div>
          <h1 className="font-display font-light text-[32px] md:text-5xl leading-[1.05] tracking-[-.01em]">
            Make the {product.name.split(' ')[0]} <em>yours.</em>
          </h1>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-[1.4fr_1fr] gap-10">
          {/* Preview — live */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="aspect-[4/5] relative overflow-hidden" style={{background: fab.c}}>
              <div className="absolute inset-0 noise opacity-20"/>
              <div className="absolute inset-0 flex items-center justify-center">
                <div style={{color: wood.c}} className="w-full h-full">
                  <svg viewBox="0 0 600 500" className="w-full h-full">
                    <rect width="600" height="500" fill={fab.c}/>
                    {/* sofa shape with live colors */}
                    <rect x="80" y="280" width="440" height="140" rx="20" fill={fab.c}/>
                    <rect x="80" y="280" width="440" height="140" rx="20" fill="black" opacity=".15"/>
                    <rect x="100" y="200" width="400" height="100" rx="18" fill={fab.c}/>
                    <rect x="100" y="200" width="400" height="100" rx="18" fill="black" opacity=".08"/>
                    <rect x="60" y="280" width="60" height="180" rx="18" fill={fab.c}/>
                    <rect x="60" y="280" width="60" height="180" rx="18" fill="black" opacity=".2"/>
                    <rect x="480" y="280" width="60" height="180" rx="18" fill={fab.c}/>
                    <rect x="480" y="280" width="60" height="180" rx="18" fill="black" opacity=".2"/>
                    {/* legs */}
                    <rect x="100" y="450" width="25" height="30" fill={leg.n==='Brass'?'#c9a24b':leg.n==='Matte black'?'#1a1a1a':wood.c}/>
                    <rect x="475" y="450" width="25" height="30" fill={leg.n==='Brass'?'#c9a24b':leg.n==='Matte black'?'#1a1a1a':wood.c}/>
                    {/* legs on each side */}
                    <rect x="285" y="455" width="20" height="25" fill={leg.n==='Brass'?'#c9a24b':leg.n==='Matte black'?'#1a1a1a':wood.c}/>
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div className="bg-black/60 text-white px-3 py-1.5 text-[11px] backdrop-blur">
                  {fab.n} · {wood.n} · {leg.n}
                </div>
                <button className="bg-white/90 w-9 h-9 flex items-center justify-center"><Icon name="camera" className="w-4 h-4"/></button>
              </div>
            </div>
            <div className="mt-4 editorial-overline text-center">Live preview — updates as you choose</div>
          </div>

          {/* Options */}
          <div className="space-y-8">
            {/* Size */}
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <div className="editorial-overline">Size</div>
                <span className="text-sm">{size.dims}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {sizes.map(s=>(
                  <button key={s.n} onClick={()=>setSize(s)} className={`p-3 border text-left transition ${size.n===s.n?'border-[color:var(--ink)] bg-[color:var(--paper-2)]':'border-[color:var(--line)]'}`}>
                    <div className="font-medium text-sm">{s.n}</div>
                    <div className="text-[11px] text-[color:var(--muted)] mt-1">{s.priceDelta >= 0 ? '+' : ''}₹{(s.priceDelta/1000).toFixed(0)}k</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Fabric */}
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <div className="editorial-overline">Fabric</div>
                <span className="text-sm">{fab.n}</span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {fabrics.map(f=>(
                  <button key={f.n} onClick={()=>setFab(f)} className={`aspect-square relative ${fab.n===f.n?'ring-2 ring-[color:var(--ink)] ring-offset-2':''}`}
                    style={{background:f.c}} title={f.n}>
                    {fab.n===f.n && <Icon name="check" className="w-4 h-4 text-white absolute inset-0 m-auto drop-shadow-lg"/>}
                  </button>
                ))}
              </div>
              {fab.price > 0 && <div className="text-xs text-[color:var(--muted)] mt-2">+₹{fab.price.toLocaleString('en-IN')} for {fab.n}</div>}
            </div>

            {/* Wood finish */}
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <div className="editorial-overline">Wood finish</div>
                <span className="text-sm">{wood.n}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {woods.map(w=>(
                  <button key={w.n} onClick={()=>setWood(w)} className={`p-3 border transition text-left ${wood.n===w.n?'border-[color:var(--ink)]':'border-[color:var(--line)]'}`}>
                    <div className="w-full h-10" style={{background:w.c}}/>
                    <div className="text-xs mt-2">{w.n}</div>
                    {w.price > 0 && <div className="text-[10px] text-[color:var(--muted)] mt-0.5">+₹{(w.price/1000).toFixed(0)}k</div>}
                  </button>
                ))}
              </div>
            </div>

            {/* Legs */}
            <div>
              <div className="flex items-baseline justify-between mb-3">
                <div className="editorial-overline">Legs</div>
                <span className="text-sm">{leg.n}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {legs.map(l=>(
                  <button key={l.n} onClick={()=>setLeg(l)} className={`p-3 border text-left transition ${leg.n===l.n?'border-[color:var(--ink)] bg-[color:var(--paper-2)]':'border-[color:var(--line)]'}`}>
                    <div className="font-medium text-sm">{l.n}</div>
                    <div className="text-[11px] text-[color:var(--muted)] mt-1">{l.price > 0 ? `+₹${l.price.toLocaleString('en-IN')}` : 'Included'}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="border-t border-[color:var(--line)] pt-6">
              <div className="flex items-baseline justify-between mb-5">
                <div>
                  <div className="editorial-overline">Your configuration</div>
                  <div className="text-sm text-[color:var(--muted)] mt-1">Made-to-order · 6–8 weeks</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-4xl">₹{total.toLocaleString('en-IN')}</div>
                  <div className="text-xs text-[color:var(--muted)]">Incl. GST</div>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="btn-solid flex-1">Add to cart</button>
                <button className="btn-line"><Icon name="heart" className="w-4 h-4"/></button>
              </div>
              <div className="mt-4 text-[11px] text-[color:var(--muted)] leading-[1.6]">
                Custom orders are manufactured to your specification and are not returnable. You'll be shown the final configuration for approval before production begins.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
