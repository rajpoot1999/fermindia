import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import RoomImg from './RoomImg.jsx';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function Blog() {
  const posts = [
    { tag: 'Guide',      t: 'How to plan a modular kitchen that lasts 15 years', min: '8 min read',  palette: ['#eaddc1', '#7b7055', '#2a2a2a'], vibe: 'kitchen' },
    { tag: 'Trend',      t: 'Japandi, explained — and how to pull it off in India', min: '6 min read',  palette: ['#f3ead7', '#8a7a5c', '#2a2a2a'], vibe: 'living' },
    { tag: 'Case Study', t: 'Inside a 4-BHK Prestige home we delivered in 54 days', min: '10 min read', palette: ['#e4d9bf', '#4b5d4f', '#2a3a2b'], vibe: 'living' },
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-10">
          <SectionHead eyebrow="Design Journal" title="Guides & inspiration from our studio." />
          <Link to="/blog" className="text-sm font-medium text-[color:var(--fern-800)] flex items-center gap-2 hover:gap-3 transition-all">
            All articles <Icon name="arrow" className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <Link to={`/blog/${toSlug(p.t)}`} key={i} className="group block">
              <div className="aspect-[4/3] rounded-xl overflow-hidden">
                <div className="w-full h-full ken-img"><RoomImg palette={p.palette} vibe={p.vibe} /></div>
              </div>
              <div className="mt-4">
                <span className="text-[11px] uppercase tracking-widest text-[color:var(--gold)]">{p.tag}</span>
                <h3 className="font-display text-xl mt-2 text-[color:var(--fern-900)] group-hover:underline underline-offset-4">{p.t}</h3>
                <div className="text-xs text-[color:var(--muted)] mt-2">{p.min}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
