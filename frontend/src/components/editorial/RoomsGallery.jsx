import { Link } from 'react-router-dom';
import RoomImg from '../RoomImg.jsx';

const rooms = [
  { n:'01', t:'Living',    count:'42 looks', palette:['#efe2c9','#8a6f52','#5a4a36'], vibe:'living' },
  { n:'02', t:'Bedroom',   count:'38 looks', palette:['#f0e4c8','#8a7a5c','#5a4a36'], vibe:'bedroom' },
  { n:'03', t:'Kitchen',   count:'27 looks', palette:['#eaddc1','#7b7055','#1c1c1c'], vibe:'kitchen' },
  { n:'04', t:'Bath',      count:'19 looks', palette:['#dfe8ea','#9db4b0','#fff'],    vibe:'bath' },
  { n:'05', t:'Workspace', count:'22 looks', palette:['#e4d9bf','#4b5d4f','#2a3a2b'], vibe:'office' },
];

export default function RoomsGallery() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <div>
            <div className="font-display font-light text-6xl md:text-7xl text-[color:var(--muted)] leading-none mb-4">02</div>
            <div className="editorial-overline mb-3">By the room</div>
            <h2 className="font-display font-light text-[32px] md:text-[52px] leading-[1.05] tracking-[-.01em]">Where to <em>begin.</em></h2>
          </div>
          <Link to="/services" className="hidden md:inline link-line text-[12.5px] tracking-[.15em] uppercase self-end">All rooms →</Link>
        </div>
      </div>

      <div className="overflow-x-auto scroll-x snap-x">
        <div className="flex gap-3 md:gap-6 px-5 md:px-10 pb-4">
          {rooms.map(r => (
            <Link key={r.n} to="/services" className="snap-s flex-shrink-0 w-[75vw] md:w-[380px]">
              <div className="aspect-[3/4] overflow-hidden">
                <RoomImg palette={r.palette} vibe={r.vibe}/>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <div className="editorial-overline">N° {r.n}</div>
                  <h3 className="font-display text-xl mt-1">{r.t}</h3>
                </div>
                <span className="text-[11px] text-[color:var(--muted)]">{r.count}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="md:hidden px-5 pt-4 text-[11px] text-[color:var(--muted)]">Swipe to explore →</div>
    </section>
  );
}
