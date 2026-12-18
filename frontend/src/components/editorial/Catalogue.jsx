import { Link } from 'react-router-dom';
import FurnitureImg from '../FurnitureImg.jsx';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const picks = [
  { n:'01', name:'Astor', kind:'Three-seater sofa', price:64999, type:'sofa' },
  { n:'02', name:'Kyoto', kind:'Platform bed',      price:48999, type:'bed' },
  { n:'03', name:'Hugo',  kind:'Lounge chair',      price:18999, type:'chair' },
  { n:'04', name:'Nara',  kind:'Dining table, six-seater', price:54999, type:'table' },
];

export default function Catalogue() {
  return (
    <section className="py-16 md:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="flex items-end justify-between mb-10 md:mb-14">
          <div>
            <div className="font-display font-light text-6xl md:text-7xl text-[color:var(--muted)] leading-none mb-4">03</div>
            <div className="editorial-overline mb-3">The catalogue</div>
            <h2 className="font-display font-light text-[32px] md:text-[52px] leading-[1.05] tracking-[-.01em]">Built to <em>keep.</em></h2>
          </div>
          <Link to="/shop" className="hidden md:inline link-line text-[12.5px] tracking-[.15em] uppercase self-end">All furniture →</Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
          {picks.map((p, i) => (
            <Link key={p.n} to={`/shop/${toSlug(p.name + ' ' + p.kind)}`} className="group block">
              <div className="aspect-[4/5] bg-[color:var(--paper-2)] overflow-hidden">
                <FurnitureImg type={p.type} bg={i%2 ? '#efe6d4' : '#f3ede0'}/>
              </div>
              <div className="mt-4">
                <div className="editorial-overline">N° {p.n}</div>
                <h3 className="font-display text-lg md:text-xl mt-1">{p.name}</h3>
                <div className="text-[12px] text-[color:var(--muted)] mt-0.5">{p.kind}</div>
                <div className="text-[13px] mt-2">₹{p.price.toLocaleString('en-IN')}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
