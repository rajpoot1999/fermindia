import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import RoomImg from './RoomImg.jsx';
import { PROJECTS } from '../data/content.js';

export default function Projects({ limit }) {
  const filters = ['All', 'Modern', 'Classic', 'Scandi', 'Kitchens', 'Bedrooms'];
  const [f, setF] = useState('All');
  const list = limit ? PROJECTS.slice(0, limit) : PROJECTS;

  return (
    <section id="projects" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-10">
          <SectionHead
            eyebrow="Featured Projects"
            title="Real homes. Real transformations."
            sub="Browse completed Fern India projects — and shop the actual furniture used inside them."
          />
          <div className="flex gap-2 overflow-x-auto scroll-x">
            {filters.map((x) => (
              <button key={x} onClick={() => setF(x)} className={`${f === x ? 'tab-active' : 'tab-inactive'} px-4 py-2 rounded-full text-xs whitespace-nowrap`}>
                {x}
              </button>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p, i) => (
            <Link to={`/projects/${i + 1}`} key={i} className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-neutral-900 block">
              <div className="absolute inset-0 ken-img">
                <RoomImg palette={p.palette} vibe={p.vibe} />
              </div>
              <div className="absolute inset-0 hero-grad" />
              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-xs uppercase tracking-widest text-white/80 bg-white/10 backdrop-blur px-2.5 py-1 rounded-full border border-white/15">{p.style}</span>
                  <button onClick={(e)=>e.preventDefault()} className="w-9 h-9 rounded-full bg-white/15 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/25">
                    <Icon name="heart" className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-white">
                  <div className="flex items-center gap-2 text-xs text-white/70">
                    <Icon name="pin" className="w-3 h-3" /> {p.city} · <Icon name="rupee" className="w-3 h-3" /> {p.budget}
                  </div>
                  <h3 className="font-display text-2xl mt-2">{p.title}</h3>
                  <div className="mt-4 flex gap-2">
                    <span className="bg-white text-[color:var(--fern-900)] text-xs px-3 py-2 rounded-full font-medium">View project</span>
                    <span className="bg-white/10 backdrop-blur text-white text-xs px-3 py-2 rounded-full border border-white/20">Shop the look</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
