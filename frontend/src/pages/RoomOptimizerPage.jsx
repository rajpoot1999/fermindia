import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import FurnitureImg from '../components/FurnitureImg.jsx';
import { PRODUCTS } from '../data/content.js';

const roomPresets = {
  Bedroom: ['bed','wardrobe','table','chair'],
  Living:  ['sofa','table','chair','cabinet'],
  Dining:  ['table','chair','chair','cabinet'],
  Office:  ['chair','table','cabinet','chair'],
};

const typeToProduct = (type) => PRODUCTS.find(p => p.type === type) || PRODUCTS[0];

export default function RoomOptimizerPage() {
  const [budget, setBudget] = useState(200000);
  const [room, setRoom] = useState('Bedroom');
  const [priority, setPriority] = useState('balanced');

  const selection = useMemo(() => {
    const types = roomPresets[room];
    const items = types.map(t => typeToProduct(t));
    // trim to fit budget
    let total = items.reduce((s,i)=>s+i.price,0);
    while (total > budget && items.length > 1) {
      items.pop();
      total = items.reduce((s,i)=>s+i.price,0);
    }
    return { items, total };
  }, [budget, room]);

  const savings = Math.round(selection.items.reduce((s,i)=>s+(i.mrp-i.price),0));

  return (
    <>
      <section className="py-12 md:py-20">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="editorial-overline mb-4">Feature · Smart budget</div>
          <h1 className="font-display font-light text-[40px] md:text-[80px] leading-[1] tracking-[-.02em] max-w-4xl">
            Tell us the <em>budget.</em> We'll build the room.
          </h1>
          <p className="mt-6 text-[color:var(--ink-2)] max-w-xl leading-[1.75]">
            Pick a room, set a figure, choose a priority — statement pieces, quality-first, or balanced. We'll suggest a combination from the Fern catalogue that fits.
          </p>
        </div>
      </section>

      <div className="hairline"/>

      <section className="py-10 md:py-16">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 grid lg:grid-cols-[1fr_1.4fr] gap-10">
          <div>
            <div className="editorial-overline mb-5">N° 01 · Which room</div>
            <div className="grid grid-cols-2 gap-2 mb-8">
              {Object.keys(roomPresets).map(r=>(
                <button key={r} onClick={()=>setRoom(r)}
                  className={`p-4 border text-left transition ${room===r?'border-[color:var(--ink)] bg-[color:var(--paper-2)]':'border-[color:var(--line)]'}`}>
                  <div className="editorial-overline">Room</div>
                  <div className="font-display text-xl mt-1">{r}</div>
                </button>
              ))}
            </div>

            <div className="editorial-overline mb-5">N° 02 · Your budget</div>
            <div className="mb-8">
              <div className="flex items-baseline justify-between mb-3">
                <span className="text-sm text-[color:var(--muted)]">Budget</span>
                <span className="font-display text-3xl">₹{(budget/100000).toFixed(1)}L</span>
              </div>
              <input type="range" min="50000" max="800000" step="10000" value={budget}
                onChange={e=>setBudget(+e.target.value)}
                className="w-full accent-[color:var(--ink)]"/>
              <div className="flex justify-between text-[11px] text-[color:var(--muted)] mt-2">
                <span>₹50k</span><span>₹4L</span><span>₹8L</span>
              </div>
            </div>

            <div className="editorial-overline mb-5">N° 03 · Priority</div>
            <div className="space-y-2">
              {[
                ['statement','Statement pieces','Fewer items, higher quality'],
                ['balanced','Balanced','Everything the room needs'],
                ['essentials','Essentials','Max coverage, mid-tier materials'],
              ].map(([k,l,d])=>(
                <label key={k} className={`flex items-start gap-3 p-4 border cursor-pointer ${priority===k?'border-[color:var(--ink)] bg-[color:var(--paper-2)]':'border-[color:var(--line)]'}`}>
                  <input type="radio" name="pr" checked={priority===k} onChange={()=>setPriority(k)} className="mt-1 accent-[color:var(--ink)]"/>
                  <div>
                    <div className="font-medium text-sm">{l}</div>
                    <div className="text-xs text-[color:var(--muted)] mt-0.5">{d}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <div className="editorial-overline mb-5">The combination</div>
            <div className="bg-[color:var(--paper-2)] p-6 md:p-8">
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <div className="editorial-overline">For your {room.toLowerCase()}</div>
                  <div className="font-display text-3xl md:text-4xl mt-1">{selection.items.length} pieces</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-3xl md:text-4xl">₹{(selection.total/1000).toFixed(0)}k</div>
                  {savings > 0 && <div className="text-xs text-[color:var(--fern-700)] mt-1">Saves ₹{(savings/1000).toFixed(0)}k vs MRP</div>}
                </div>
              </div>

              <div className="space-y-3">
                {selection.items.map((item, i)=>(
                  <div key={i} className="flex gap-4 bg-[color:var(--paper)] p-3">
                    <div className="w-20 h-20 bg-[color:var(--paper-2)] flex-shrink-0">
                      <FurnitureImg type={item.type} bg="#efe6d4"/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] uppercase tracking-widest text-[color:var(--muted)]">N° 0{i+1} · {item.cat}</div>
                      <div className="font-medium text-sm mt-0.5 truncate">{item.name}</div>
                      <div className="text-[11px] text-[color:var(--muted)] mt-1">In stock · Delivers in 7-10 days</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">₹{item.price.toLocaleString('en-IN')}</div>
                      <button className="text-[11px] text-[color:var(--muted)] hover:underline mt-1">Swap →</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/cart" className="btn-solid">Add all to cart</Link>
                <Link to="/book-consultation" className="btn-line">Save as quote</Link>
              </div>
              <p className="text-[11px] text-[color:var(--muted)] mt-4 leading-[1.6]">
                Suggestions are based on current catalogue, stock levels, and your inputs. Final pricing includes GST and delivery. A designer can refine this combination for you.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
