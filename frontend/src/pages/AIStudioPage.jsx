import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import AIStudio from '../components/AIStudio.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import RoomImg from '../components/RoomImg.jsx';

export default function AIStudioPage() {
  const [file, setFile] = useState(null);
  const [style, setStyle] = useState('Modern');
  const [generated, setGenerated] = useState(false);

  const styles = ['Modern','Classic','Scandinavian','Industrial','Boho','Japandi'];

  return (
    <>
      <PageHero
        eyebrow="AI Room Studio"
        title="Upload your room. See it reimagined."
        sub="Our AI generates interior concepts in your chosen style — and matches them to actual Fern furniture you can buy."
        crumbs={[{ label: 'AI Room Studio' }]}
      />

      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="font-display text-2xl text-[color:var(--fern-900)]">1. Upload your room</h2>
              <label className="mt-5 block border-2 border-dashed border-neutral-300 rounded-xl p-10 text-center cursor-pointer hover:border-[color:var(--fern-700)] bg-[color:var(--sand-50)]">
                <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} className="hidden" />
                <Icon name="camera" className="w-8 h-8 mx-auto text-[color:var(--fern-700)]" />
                <div className="mt-3 text-sm font-medium">{file ? file.name : 'Drop a room photo or click to browse'}</div>
                <div className="text-xs text-[color:var(--muted)] mt-1">JPG or PNG · up to 10 MB</div>
              </label>

              <h2 className="font-display text-2xl text-[color:var(--fern-900)] mt-10">2. Pick a style</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {styles.map((s) => (
                  <button key={s} onClick={() => setStyle(s)} className={`px-4 py-2 rounded-full text-xs border transition ${style === s ? 'bg-[color:var(--fern-800)] border-[color:var(--fern-800)] text-white' : 'border-neutral-200 hover:bg-[color:var(--sand-50)]'}`}>{s}</button>
                ))}
              </div>

              <h2 className="font-display text-2xl text-[color:var(--fern-900)] mt-10">3. Set your preferences</h2>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <select className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm">
                  <option>Living room</option><option>Bedroom</option><option>Kitchen</option><option>Bath</option>
                </select>
                <select className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm">
                  <option>Warm neutrals</option><option>Cool palette</option><option>Earthy tones</option><option>Bold accents</option>
                </select>
                <select className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm">
                  <option>Budget: ₹1-3L</option><option>Budget: ₹3-5L</option><option>Budget: ₹5-10L</option><option>Luxury</option>
                </select>
                <select className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm">
                  <option>Family-friendly</option><option>Pet-friendly</option><option>Work from home</option><option>Minimalist</option>
                </select>
              </div>

              <button onClick={() => setGenerated(true)} className="btn-primary mt-8 px-6 py-3.5 rounded-md text-sm font-medium flex items-center gap-2">
                <Icon name="spark" className="w-4 h-4" /> Generate 4 room concepts
              </button>
            </div>

            <div className="lg:sticky lg:top-24 lg:self-start">
              {!generated ? (
                <div className="bg-[color:var(--sand-50)] rounded-2xl aspect-square flex flex-col items-center justify-center text-center p-10">
                  <Icon name="spark" className="w-10 h-10 text-[color:var(--fern-700)]" />
                  <div className="font-display text-xl mt-4 text-[color:var(--fern-900)]">AI designs appear here</div>
                  <div className="text-sm text-[color:var(--muted)] mt-2">Upload, choose style, hit generate.</div>
                </div>
              ) : (
                <div>
                  <div className="text-xs uppercase tracking-widest text-[color:var(--muted)] mb-3">4 concepts generated · 7 seconds</div>
                  <div className="grid grid-cols-2 gap-3">
                    {[['#d9c9a7','#8a7a5c','#2a2a2a','living'],['#efe2c9','#6b4a2c','#1f2a24','bedroom'],['#dde8ea','#6f8f8b','#243031','bath'],['#eaddc1','#7b7055','#2a2a2a','kitchen']].map((p,i) => (
                      <div key={i} className="group relative">
                        <div className="aspect-square rounded-xl overflow-hidden">
                          <RoomImg palette={p.slice(0,3)} vibe={p[3]} />
                        </div>
                        <button className="absolute bottom-2 right-2 bg-white/90 text-xs px-2 py-1 rounded-full font-medium">Concept {i+1}</button>
                      </div>
                    ))}
                  </div>
                  <button className="btn-primary mt-5 w-full py-3 rounded-md text-sm flex items-center justify-center gap-2">
                    Shop matched furniture <Icon name="arrow" className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <AIStudio />
    </>
  );
}
