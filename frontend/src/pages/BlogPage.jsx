import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import RoomImg from '../components/RoomImg.jsx';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const posts = [
  { tag:'Guide',       t:'How to plan a modular kitchen that lasts 15 years',   excerpt:'Materials, hardware, finishes — the choices that make the difference.',       min:'8 min',  palette:['#eaddc1','#7b7055','#2a2a2a'], vibe:'kitchen' },
  { tag:'Trend',       t:'Japandi, explained — and how to pull it off in India', excerpt:'Minimal meets warm. A primer on the style everyone is asking for.',          min:'6 min',  palette:['#f3ead7','#8a7a5c','#2a2a2a'], vibe:'living' },
  { tag:'Case Study',  t:'Inside a 4-BHK Prestige home we delivered in 54 days', excerpt:'A deep dive into how we planned, built and installed this Bangalore home.', min:'10 min', palette:['#e4d9bf','#4b5d4f','#2a3a2b'], vibe:'living' },
  { tag:'Guide',       t:'Choosing the right sofa — size, fabric, warranty',     excerpt:"Don't buy a sofa without reading this. Save yourself the regret.",            min:'7 min',  palette:['#f0e4c8','#8a6f52','#3a2a1c'], vibe:'living' },
  { tag:'Materials',   t:'Solid wood vs engineered wood: an honest take',        excerpt:'Which actually lasts longer? Which fits your climate? We tested both.',    min:'9 min',  palette:['#efe2c9','#6b4a2c','#1f2a24'], vibe:'bedroom' },
  { tag:'Inspiration', t:'10 bedroom designs that use under-bed storage well',   excerpt:'Clever ways to turn dead space into daily utility.',                        min:'5 min',  palette:['#dde8ea','#6f8f8b','#243031'], vibe:'bedroom' },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Design Journal"
        title="Guides, trends and case studies from our studio."
        sub="Written by our designers. For anyone planning a home, not just the pros."
        crumbs={[{ label: 'Blog' }]}
      />
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((p, i) => (
            <Link to={`/blog/${toSlug(p.t)}`} key={i} className="group block">
              <div className="aspect-[4/3] rounded-xl overflow-hidden">
                <div className="w-full h-full ken-img"><RoomImg palette={p.palette} vibe={p.vibe} /></div>
              </div>
              <div className="mt-4">
                <span className="text-[11px] uppercase tracking-widest text-[color:var(--gold)]">{p.tag}</span>
                <h3 className="font-display text-xl mt-2 text-[color:var(--fern-900)] group-hover:underline underline-offset-4">{p.t}</h3>
                <p className="text-sm text-[color:var(--muted)] mt-2">{p.excerpt}</p>
                <div className="text-xs text-[color:var(--muted)] mt-3">{p.min} read</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
