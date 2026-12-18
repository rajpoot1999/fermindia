import { useState } from 'react';
import { Link } from 'react-router-dom';
import FurnitureImg from '../components/FurnitureImg.jsx';
import Icon from '../components/Icon.jsx';
import { PRODUCTS } from '../data/content.js';

const arReady = PRODUCTS.slice(0, 6).map(p => ({ ...p, model3d: true }));

export default function VirtualTryOnPage() {
  const [picked, setPicked] = useState(arReady[0]);
  const [hasCam, setHasCam] = useState(false);

  return (
    <>
      <section className="py-12 md:py-20 bg-[color:var(--paper)]">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="editorial-overline mb-4">Feature · AR</div>
          <h1 className="font-display font-light text-[40px] md:text-[80px] leading-[1] tracking-[-.02em] max-w-4xl">
            See it in your home. <em className="italic">Before</em> it ships.
          </h1>
          <p className="mt-6 text-[color:var(--ink-2)] max-w-xl leading-[1.75]">
            Point your phone camera at the floor. Tap to place any Fern piece at its real size. Walk around it. Feel the scale. Only then, buy.
          </p>
        </div>
      </section>

      <div className="hairline"/>

      <section className="py-10 md:py-16">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-[1fr_380px] gap-10">
          <div>
            <div className="editorial-overline mb-3">N° 01 · Your room</div>
            <div className="aspect-[4/3] bg-[color:var(--paper-2)] relative overflow-hidden flex items-center justify-center">
              {!hasCam ? (
                <div className="text-center p-10">
                  <Icon name="camera" className="w-12 h-12 mx-auto text-[color:var(--muted)]"/>
                  <div className="font-display text-2xl mt-4">Point your camera at the floor</div>
                  <p className="text-sm text-[color:var(--muted)] mt-2 max-w-sm mx-auto">We'll detect the surface, then let you place the {picked.name} at its real dimensions.</p>
                  <button onClick={()=>setHasCam(true)} className="btn-solid mt-8">
                    <Icon name="camera" className="w-4 h-4 inline mr-2"/> Allow camera
                  </button>
                  <div className="mt-6 text-[11px] text-[color:var(--muted)] tracking-widest uppercase">Works on iOS 15+ · Android 10+ · ARKit / ARCore</div>
                </div>
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2a3a2d] via-[#4b5d4f] to-[#3b4a3d] opacity-90"/>
                  <div className="absolute inset-0 noise opacity-40"/>
                  <div className="relative text-center text-white">
                    <div className="w-64 h-64 mx-auto relative">
                      <FurnitureImg type={picked.type} bg="transparent"/>
                      <div className="absolute inset-0 border-2 border-dashed border-[color:var(--gold)]/60 rounded-xl"/>
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-[11px] bg-black/60 px-2 py-0.5 rounded">AR preview · 210 × 95 × 85 cm</div>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white text-xs">
                    <span className="bg-black/60 px-3 py-1.5 rounded backdrop-blur">📍 Floor detected</span>
                    <div className="flex gap-2">
                      <button className="bg-black/60 w-10 h-10 rounded-full backdrop-blur flex items-center justify-center"><Icon name="plus" className="w-4 h-4"/></button>
                      <button className="bg-black/60 w-10 h-10 rounded-full backdrop-blur flex items-center justify-center"><Icon name="minus" className="w-4 h-4"/></button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="mt-6 grid grid-cols-3 md:grid-cols-5 gap-3">
              {[
                ['Move',   'ruler'],
                ['Rotate', 'spark'],
                ['Scale',  'plus'],
                ['Snap',   'camera'],
                ['Compare','layers'],
              ].map(([t,i])=>(
                <button key={t} className="p-3 border border-[color:var(--line)] text-xs flex flex-col items-center gap-1.5 hover:border-[color:var(--ink)]">
                  <Icon name={i} className="w-4 h-4"/>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <aside>
            <div className="editorial-overline mb-3">N° 02 · Pick a piece</div>
            <div className="space-y-3">
              {arReady.map(p => (
                <button key={p.name} onClick={()=>setPicked(p)}
                  className={`w-full flex gap-3 p-3 border transition ${picked.name===p.name?'border-[color:var(--ink)] bg-[color:var(--paper-2)]':'border-[color:var(--line)]'}`}>
                  <div className="w-16 h-16 bg-[color:var(--paper-2)] flex-shrink-0"><FurnitureImg type={p.type} bg="#efe6d4"/></div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="text-[10px] uppercase tracking-widest text-[color:var(--muted)]">3D ready</div>
                    <div className="font-medium text-sm truncate">{p.name}</div>
                    <div className="text-xs text-[color:var(--muted)] mt-0.5">₹{p.price.toLocaleString('en-IN')}</div>
                  </div>
                </button>
              ))}
            </div>
            <Link to="/shop" className="link-line text-xs tracking-[.15em] uppercase mt-6 inline-block">All 3D models →</Link>
          </aside>
        </div>
      </section>

      <div className="hairline"/>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-5 md:px-10 text-center">
          <div className="editorial-overline mb-4">What you'll notice</div>
          <h2 className="font-display font-light text-3xl md:text-5xl leading-[1.1] tracking-[-.01em]">
            That &ldquo;hmm, maybe not&rdquo; moment — <em>before</em> delivery day.
          </h2>
          <p className="mt-6 text-[color:var(--ink-2)] leading-[1.75]">
            Dimensions in cm look different on your screen than they do under your ceiling. AR shows you true scale against your actual walls. Door clearance, sofa reach, the gap next to the TV — all visible before purchase.
          </p>
        </div>
      </section>
    </>
  );
}
