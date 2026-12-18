import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import FurnitureImg from '../components/FurnitureImg.jsx';
import { PRODUCTS } from '../data/content.js';

const prodDims = {
  'Astor 3-seater Sofa':    { w:210, d:95,  h:85 },
  'Kyoto Platform Bed':     { w:180, d:210, h:38 },
  'Hugo Lounge Chair':      { w:78,  d:80,  h:92 },
  'Nara Dining Table — 6':  { w:180, d:90,  h:76 },
  'Luna Storage Cabinet':   { w:120, d:45,  h:180 },
  'Aspen Fabric Recliner':  { w:90,  d:100, h:105 },
  'Fern Modular Wardrobe':  { w:240, d:60,  h:230 },
  'Ember Coffee Table':     { w:120, d:60,  h:42 },
};

export default function FitCheckerPage() {
  const [product, setProduct] = useState(PRODUCTS[0]);
  const [room, setRoom] = useState({ w: 380, d: 320, door: 90 });

  const dims = prodDims[product.name] || { w:200, d:90, h:90 };
  const result = useMemo(() => {
    const clearance = 60; // cm walk-around
    const needsW = dims.w + clearance;
    const needsD = dims.d + clearance;
    const doorFit = Math.min(dims.w, dims.d) < room.door + 5;
    const roomFit = room.w >= needsW && room.d >= needsD;
    return { doorFit, roomFit, needsW, needsD };
  }, [dims, room]);

  return (
    <>
      <section className="py-12 md:py-20">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="editorial-overline mb-4">Feature · Fit check</div>
          <h1 className="font-display font-light text-[40px] md:text-[80px] leading-[1] tracking-[-.02em] max-w-4xl">
            Will it <em>fit</em> through the door?
          </h1>
          <p className="mt-6 text-[color:var(--ink-2)] max-w-xl leading-[1.75]">
            A quick dimensional check — not a site survey. Enter your room's measurements and the doorway width. We'll flag anything tight, before you fall for a sofa that won't make it to the lift.
          </p>
        </div>
      </section>

      <div className="hairline"/>

      <section className="py-10 md:py-16">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-2 gap-12 md:gap-16">
          <div>
            <div className="editorial-overline mb-5">N° 01 · Pick a product</div>
            <div className="grid grid-cols-2 gap-3">
              {PRODUCTS.slice(0, 6).map(p=>(
                <button key={p.name} onClick={()=>setProduct(p)}
                  className={`text-left border p-3 transition ${product.name===p.name?'border-[color:var(--ink)]':'border-[color:var(--line)]'}`}>
                  <div className="aspect-[4/3] bg-[color:var(--paper-2)]"><FurnitureImg type={p.type} bg="#efe6d4"/></div>
                  <div className="text-xs mt-2 font-medium truncate">{p.name}</div>
                  <div className="text-[11px] text-[color:var(--muted)] mt-0.5">
                    {prodDims[p.name]?.w} × {prodDims[p.name]?.d} × {prodDims[p.name]?.h} cm
                  </div>
                </button>
              ))}
            </div>

            <div className="editorial-overline mt-10 mb-5">N° 02 · Your room (in cm)</div>
            <div className="space-y-6">
              {[
                ['Room width', 'w', 100, 800],
                ['Room depth', 'd', 100, 800],
                ['Doorway width', 'door', 60, 150],
              ].map(([label, key, min, max])=>(
                <div key={key}>
                  <div className="flex justify-between text-sm mb-2">
                    <span>{label}</span>
                    <span className="font-medium">{room[key]} cm</span>
                  </div>
                  <input type="range" min={min} max={max} value={room[key]}
                    onChange={e=>setRoom({...room, [key]: +e.target.value})}
                    className="w-full accent-[color:var(--ink)]"/>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="editorial-overline mb-5">N° 03 · The verdict</div>

            {/* Visual room layout */}
            <div className="bg-[color:var(--paper-2)] p-6 relative" style={{aspectRatio: `${room.w}/${room.d}`, minHeight:'280px'}}>
              <div className="absolute inset-0 border-2 border-[color:var(--ink)]/40"/>
              <div
                className="absolute bg-[color:var(--fern-800)]/80 flex items-center justify-center text-[color:var(--paper)] text-xs"
                style={{
                  left:'50%', top:'50%',
                  transform:'translate(-50%,-50%)',
                  width:`${(dims.w/room.w)*100}%`,
                  height:`${(dims.d/room.d)*100}%`,
                }}
              >
                {product.name.split(' ')[0]}
              </div>
              <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-[color:var(--muted)]">{room.w} cm</div>
              <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] uppercase tracking-widest text-[color:var(--muted)] origin-left">{room.d} cm</div>
              <div className="absolute -bottom-6 left-0 text-[10px] text-[color:var(--muted)]">↔ door: {room.door} cm</div>
            </div>

            <div className="mt-8 space-y-3">
              <div className={`flex items-center gap-3 p-4 border ${result.roomFit?'border-[color:var(--fern-700)] bg-[color:var(--fern-50)]':'border-[color:var(--rust)] bg-[#fdf2ed]'}`}>
                <Icon name={result.roomFit?'check':'close'} className={`w-5 h-5 ${result.roomFit?'text-[color:var(--fern-700)]':'text-[color:var(--rust)]'}`}/>
                <div>
                  <div className="font-medium text-sm">{result.roomFit ? 'Room has enough space' : 'Room is tight'}</div>
                  <div className="text-xs text-[color:var(--muted)]">Needs {result.needsW} × {result.needsD} cm (incl. 60 cm walk-around)</div>
                </div>
              </div>
              <div className={`flex items-center gap-3 p-4 border ${result.doorFit?'border-[color:var(--fern-700)] bg-[color:var(--fern-50)]':'border-[color:var(--rust)] bg-[#fdf2ed]'}`}>
                <Icon name={result.doorFit?'check':'close'} className={`w-5 h-5 ${result.doorFit?'text-[color:var(--fern-700)]':'text-[color:var(--rust)]'}`}/>
                <div>
                  <div className="font-medium text-sm">{result.doorFit ? 'Fits through the door' : "Won't fit through the door"}</div>
                  <div className="text-xs text-[color:var(--muted)]">Narrowest side is {Math.min(dims.w, dims.d)} cm vs {room.door} cm doorway</div>
                </div>
              </div>
              {!result.doorFit && (
                <div className="text-xs text-[color:var(--muted)] leading-[1.7] p-3 bg-neutral-50">
                  <strong>Tip:</strong> Check if your model is modular. Many Fern pieces arrive flat-packed and assemble on-site, bypassing door constraints.
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`/shop/${product.name.toLowerCase().replace(/\s+/g,'-')}`} className="btn-solid">View product</Link>
              <Link to="/book-consultation" className="btn-line">Request a site survey</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
