import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import RoomImg from './RoomImg.jsx';

export default function AIStudio() {
  const [style, setStyle] = useState('Modern');
  const styles = ['Modern', 'Classic', 'Scandinavian', 'Industrial', 'Boho', 'Japandi'];
  const features = [
    { t: 'AI Room Makeover', d: 'Upload a photo. Pick a style. Get concepts.', i: 'spark' },
    { t: 'Virtual Try-On', d: 'Place our furniture inside your room.', i: 'sofa' },
    { t: 'Design Assistant', d: 'Chat with AI for suggestions, budgets, swaps.', i: 'chat' },
    { t: 'Fit Checker', d: 'Check if that sofa actually fits your door.', i: 'ruler' },
  ];

  return (
    <section id="ai" className="py-20 md:py-28 bg-[color:var(--fern-900)] text-white relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-20" />
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHead
              eyebrow="AI Room Studio"
              title="Upload your room. See it reimagined — in your style."
              sub="Our AI generates design concepts matched to actual Fern India furniture you can buy. Design to purchase, in one click."
              theme="light"
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {styles.map((s) => (
                <button
                  key={s}
                  onClick={() => setStyle(s)}
                  className={`px-4 py-2 rounded-full text-xs border transition ${style === s ? 'bg-[color:var(--gold)] border-[color:var(--gold)] text-white' : 'border-white/20 hover:bg-white/5'}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {features.map((f) => (
                <div key={f.t} className="bg-white/5 border border-white/10 rounded-lg p-4 backdrop-blur">
                  <Icon name={f.i} className="w-5 h-5 text-[color:var(--gold)] mb-3" />
                  <div className="font-medium">{f.t}</div>
                  <div className="text-xs text-white/60 mt-1">{f.d}</div>
                </div>
              ))}
            </div>
            <Link to="/ai-studio" className="mt-10 bg-[color:var(--gold)] hover:bg-[#9d7638] transition inline-flex px-6 py-3.5 rounded-md text-sm font-medium items-center gap-2">
              Try AI Room Studio <Icon name="arrow" className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl overflow-hidden ring-1 ring-white/10 aspect-square"><RoomImg palette={['#d9c9a7', '#8a7a5c', '#2a2a2a']} vibe="living" /></div>
              <div className="rounded-xl overflow-hidden ring-1 ring-white/10 aspect-square"><RoomImg palette={['#efe2c9', '#6b4a2c', '#1f2a24']} vibe="bedroom" /></div>
              <div className="rounded-xl overflow-hidden ring-1 ring-white/10 aspect-square"><RoomImg palette={['#dde8ea', '#6f8f8b', '#243031']} vibe="bath" /></div>
              <div className="rounded-xl overflow-hidden ring-1 ring-white/10 aspect-square"><RoomImg palette={['#eaddc1', '#7b7055', '#2a2a2a']} vibe="kitchen" /></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white text-[color:var(--ink)] rounded-xl p-4 shadow-2xl max-w-xs hidden md:block">
              <div className="flex items-center gap-2 text-xs text-[color:var(--fern-700)]">
                <span className="w-2 h-2 rounded-full bg-[color:var(--fern-600)] animate-pulse" /> AI generated · 7 seconds
              </div>
              <div className="font-display text-base mt-2">"Warm, Scandi living with oak-tone finishes"</div>
              <div className="text-xs text-[color:var(--muted)] mt-1">6 Fern products matched · Est. ₹1.8L</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
