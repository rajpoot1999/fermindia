import { Link } from 'react-router-dom';
import RoomImg from '../components/RoomImg.jsx';
import Icon from '../components/Icon.jsx';

const packages = [
  {
    slug:'belmondo-living',
    name:'The Belmondo Living Room',
    tag:'Modern Classic',
    contains:['Astor 3-seater sofa','Nara coffee table','Luna media unit','Hugo lounge chair','Nest side table ×2'],
    price:142000,
    mrp:186000,
    palette:['#efe2c9','#4b5d4f','#2a3a2b'],
    vibe:'living',
    pieces:6,
  },
  {
    slug:'kyoto-bedroom',
    name:'The Kyoto Bedroom',
    tag:'Warm Contemporary',
    contains:['Kyoto platform bed','Twin nightstands','Dresser','Reading chair','Fern wardrobe 8ft'],
    price:184000,
    mrp:242000,
    palette:['#f0e4c8','#8a6f52','#3a2a1c'],
    vibe:'bedroom',
    pieces:5,
  },
  {
    slug:'chef-kitchen',
    name:'The Chef Kitchen',
    tag:'Modular',
    contains:['Base + wall units','Quartz countertop','Pull-out tandems','Tall unit','Hood + hob cutouts','Soft-close hardware'],
    price:265000,
    mrp:340000,
    palette:['#eaddc1','#7b7055','#2a2a2a'],
    vibe:'kitchen',
    pieces:'Full kitchen',
  },
  {
    slug:'dining-six',
    name:'The Dining Set — Six',
    tag:'Scandi',
    contains:['Nara dining table','Six Hugo chairs','Serving console','Pendant light'],
    price:98000,
    mrp:128000,
    palette:['#f3ead7','#8a7a5c','#5a4a36'],
    vibe:'dining',
    pieces:9,
  },
  {
    slug:'home-office',
    name:'The Home Office',
    tag:'Work from home',
    contains:['Oak writing desk','Aspen task chair','Overhead shelving','Storage cabinet'],
    price:84000,
    mrp:112000,
    palette:['#e4d9bf','#4b5d4f','#2a3a2b'],
    vibe:'office',
    pieces:4,
  },
  {
    slug:'spa-bath',
    name:'The Spa Bath',
    tag:'Minimal',
    contains:['Vanity unit','Mirror cabinet','Fittings set','Tall storage'],
    price:112000,
    mrp:148000,
    palette:['#dfe8ea','#6f8f8b','#243031'],
    vibe:'bath',
    pieces:4,
  },
];

export default function PackagesPage() {
  return (
    <>
      <section className="py-12 md:py-20">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="editorial-overline mb-4">Feature · Complete packages</div>
          <h1 className="font-display font-light text-[40px] md:text-[80px] leading-[1] tracking-[-.02em] max-w-4xl">
            Whole rooms. <em>One cart.</em>
          </h1>
          <p className="mt-6 text-[color:var(--ink-2)] max-w-xl leading-[1.75]">
            Curated combinations our designers actually specify. Every piece complements the next. Delivered and installed together — not in six separate trips.
          </p>
        </div>
      </section>

      <div className="hairline"/>

      <section className="py-10 md:py-16">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="grid md:grid-cols-2 gap-x-6 gap-y-12 md:gap-y-16">
            {packages.map((p,i) => (
              <article key={p.slug} className={`${i===0 ? 'md:col-span-2' : ''}`}>
                <Link to="/shop" className="group block">
                  <div className={`${i===0 ? 'aspect-[16/9]' : 'aspect-[4/3]'} overflow-hidden`}>
                    <div className="w-full h-full ken-img">
                      <RoomImg palette={p.palette} vibe={p.vibe}/>
                    </div>
                  </div>
                  <div className={`mt-5 ${i===0 ? 'md:grid md:grid-cols-[1fr_320px] md:gap-10' : ''}`}>
                    <div>
                      <div className="flex items-center gap-4 mb-2">
                        <div className="editorial-overline">{p.tag}</div>
                        <span className="text-[11px] text-[color:var(--muted)]">·</span>
                        <span className="text-[11px] text-[color:var(--muted)]">{p.pieces === 'Full kitchen' ? p.pieces : `${p.pieces} pieces`}</span>
                      </div>
                      <h2 className={`font-display font-light ${i===0 ? 'text-3xl md:text-5xl' : 'text-2xl md:text-3xl'} leading-[1.1] tracking-[-.01em]`}>{p.name}</h2>
                      <ul className="mt-4 text-sm text-[color:var(--ink-2)] space-y-1.5 leading-[1.6]">
                        {p.contains.slice(0, i===0 ? 6 : 3).map(x => (
                          <li key={x} className="flex items-start gap-2">
                            <span className="text-[color:var(--muted)] mt-[6px]">·</span> {x}
                          </li>
                        ))}
                        {p.contains.length > (i===0 ? 6 : 3) && (
                          <li className="text-[11px] text-[color:var(--muted)]">+ {p.contains.length - (i===0 ? 6 : 3)} more</li>
                        )}
                      </ul>
                    </div>
                    <div className={i===0 ? 'md:text-right mt-5 md:mt-0' : 'mt-5'}>
                      <div className="flex items-baseline gap-3">
                        <div className="font-display text-3xl md:text-4xl">₹{(p.price/1000).toFixed(0)}k</div>
                        <div className="text-sm text-[color:var(--muted)] line-through">₹{(p.mrp/1000).toFixed(0)}k</div>
                      </div>
                      <div className="text-xs text-[color:var(--fern-700)] mt-1">Save ₹{((p.mrp-p.price)/1000).toFixed(0)}k · {Math.round((1-p.price/p.mrp)*100)}% off</div>
                      <div className="mt-5 flex gap-3 md:justify-end">
                        <span className="btn-solid">Shop the set</span>
                        <span className="link-line text-[12.5px] tracking-[.15em] uppercase self-center">Customise →</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
