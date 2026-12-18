import Icon from '../../components/Icon.jsx';
import RoomImg from '../../components/RoomImg.jsx';

const saved = [
  { t:'Warm Scandi Living',  d:'AI generated · 3 Dec', palette:['#efe2c9','#4b5d4f','#2a3a2b'], vibe:'living' },
  { t:'Japandi Bedroom',     d:'AI generated · 1 Dec', palette:['#f3ead7','#8a7a5c','#2a2a2a'], vibe:'bedroom' },
  { t:'Chef Modular Kitchen',d:'AI generated · 29 Nov',palette:['#eaddc1','#7b7055','#2a2a2a'], vibe:'kitchen' },
  { t:'Spa Bath',            d:'AI generated · 25 Nov',palette:['#dde8ea','#6f8f8b','#243031'], vibe:'bath' },
];

export default function SavedDesigns() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-[color:var(--fern-900)]">Saved designs</h1>
          <p className="text-sm text-[color:var(--muted)] mt-1">AI-generated concepts, 3D layouts and favourite projects.</p>
        </div>
        <div className="flex gap-2">
          {['All','AI generated','3D layouts','Favourites'].map(t=>(
            <button key={t} className={`px-3 py-1.5 text-xs rounded-full ${t==='All'?'bg-[color:var(--fern-800)] text-white':'bg-white border border-neutral-200'}`}>{t}</button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {saved.map((s,i)=>(
          <div key={i} className="group bg-white rounded-xl overflow-hidden border border-neutral-200">
            <div className="aspect-[4/3] relative">
              <RoomImg palette={s.palette} vibe={s.vibe} />
              <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center">
                <Icon name="heart" className="w-4 h-4 text-red-500" stroke="none"/>
              </button>
            </div>
            <div className="p-4">
              <div className="font-display text-lg text-[color:var(--fern-900)]">{s.t}</div>
              <div className="text-xs text-[color:var(--muted)] mt-1">{s.d}</div>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 text-xs py-2 bg-[color:var(--fern-800)] text-white rounded-md">Open</button>
                <button className="text-xs py-2 px-3 border border-neutral-200 rounded-md">Share</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
