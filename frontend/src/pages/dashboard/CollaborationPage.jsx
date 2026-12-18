import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import RoomImg from '../../components/RoomImg.jsx';

const activity = [
  { t:'09:42 today',   actor:'Ritu K. (Designer)', text:'Uploaded v4 of the Living Room renders',  type:'upload', version:'v4', needsAction:true },
  { t:'Yesterday 5pm', actor:'You',                 text:'Approved the wardrobe shutter samples',   type:'approve' },
  { t:'Mon 7 Dec',     actor:'Ritu K.',             text:'Shared revised material board for kitchen', type:'upload', version:'v2' },
  { t:'Mon 7 Dec',     actor:'You',                 text:'"Can we try a warmer stain on the TV unit?"', type:'comment' },
  { t:'Sun 6 Dec',     actor:'Sanjay P. (Project Mgr)', text:'Updated project timeline — handover moved to Jan 7', type:'system' },
  { t:'Sat 5 Dec',     actor:'Ritu K.',             text:'Uploaded v3 of the Master Bedroom',       type:'upload', version:'v3' },
];

const designs = [
  { t:'Living Room',    version:'v4', date:'Today',    status:'Pending approval', palette:['#efe2c9','#4b5d4f','#2a3a2b'], vibe:'living' },
  { t:'Master Bedroom', version:'v3', date:'Sat',      status:'Approved',         palette:['#f0e4c8','#8a6f52','#3a2a1c'], vibe:'bedroom' },
  { t:'Kitchen',        version:'v2', date:'Mon',      status:'Revision needed',  palette:['#eaddc1','#7b7055','#2a2a2a'], vibe:'kitchen' },
  { t:'Guest Bath',     version:'v1', date:'3 Dec',    status:'Approved',         palette:['#dfe8ea','#6f8f8b','#243031'], vibe:'bath' },
];

const statusColor = {
  'Pending approval':'bg-amber-100 text-amber-800',
  'Approved':'bg-green-100 text-green-800',
  'Revision needed':'bg-orange-100 text-orange-800',
};

export default function CollaborationPage() {
  const [thread, setThread] = useState(0);

  return (
    <div>
      <div className="mb-6">
        <div className="editorial-overline mb-2 text-[color:var(--muted)]">Project · Prestige Lakeside, 3 BHK</div>
        <h1 className="font-display text-3xl text-[color:var(--fern-900)]">Collaboration room</h1>
        <p className="text-sm text-[color:var(--muted)] mt-1">Designers, you, approved family — one workspace. Every decision tracked.</p>
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        <div className="space-y-6">
          {/* Design versions */}
          <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
            <div className="p-4 border-b border-neutral-100 flex items-center justify-between">
              <h3 className="font-display text-lg">Designs — latest versions</h3>
              <button className="text-xs text-[color:var(--fern-800)] font-medium">All versions</button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4">
              {designs.map((d,i)=>(
                <div key={i} className="group cursor-pointer" onClick={()=>setThread(i)}>
                  <div className="aspect-[4/3] overflow-hidden"><RoomImg palette={d.palette} vibe={d.vibe}/></div>
                  <div className="mt-2 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">{d.t}</div>
                      <div className="text-[11px] text-[color:var(--muted)]">{d.version} · {d.date}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded mt-2 inline-block ${statusColor[d.status]}`}>{d.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pending action */}
          <div className="bg-[color:var(--fern-50)] border border-[color:var(--fern-100)] rounded-xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[color:var(--fern-800)] text-white flex items-center justify-center flex-shrink-0">
                <Icon name="check" className="w-4 h-4"/>
              </div>
              <div className="flex-1">
                <div className="text-[11px] uppercase tracking-widest text-[color:var(--fern-800)]">Awaiting your approval</div>
                <div className="font-display text-lg mt-1">Living Room — v4</div>
                <p className="text-sm text-[color:var(--muted)] mt-1">3 changes since v3: fabric tone adjusted, TV unit relocated, pendant light swapped. Ritu has left notes.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2"><Icon name="check" className="w-4 h-4"/> Approve v4</button>
                  <button className="px-4 py-2 border border-neutral-300 rounded-md text-sm">Request revision</button>
                  <button className="px-4 py-2 border border-neutral-300 rounded-md text-sm">Compare v3 ↔ v4</button>
                </div>
              </div>
            </div>
          </div>

          {/* Activity feed */}
          <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
            <div className="p-4 border-b border-neutral-100 font-display text-lg">Activity</div>
            <div className="divide-y divide-neutral-100">
              {activity.map((a,i)=>(
                <div key={i} className="p-4 flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-[color:var(--sand-50)] flex items-center justify-center flex-shrink-0">
                    <Icon name={
                      a.type==='upload' ? 'palette' :
                      a.type==='approve' ? 'check' :
                      a.type==='comment' ? 'chat' :
                      'calendar'
                    } className="w-4 h-4 text-[color:var(--fern-800)]"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm">
                      <span className="font-medium">{a.actor}</span> <span className="text-[color:var(--muted)]">·</span> {a.text}
                    </div>
                    <div className="text-xs text-[color:var(--muted)] mt-0.5">{a.t}</div>
                  </div>
                  {a.needsAction && <span className="text-[10px] uppercase tracking-widest bg-[color:var(--gold)]/20 text-[color:var(--gold)] px-2 py-1 rounded h-fit">Action</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          {/* Team */}
          <div className="bg-white rounded-xl border border-neutral-200 p-5">
            <div className="editorial-overline mb-3">Your team</div>
            {[
              ['Ritu K.',   'Principal designer',  'R'],
              ['Sanjay P.', 'Project manager',     'S'],
              ['Priya M.',  'Factory liaison',     'P'],
            ].map(([n,r,i])=>(
              <div key={n} className="flex items-center gap-3 py-2">
                <div className="w-9 h-9 rounded-full bg-[color:var(--fern-800)] text-white flex items-center justify-center text-xs font-medium">{i}</div>
                <div>
                  <div className="text-sm font-medium">{n}</div>
                  <div className="text-xs text-[color:var(--muted)]">{r}</div>
                </div>
              </div>
            ))}
            <button className="mt-3 w-full border border-dashed border-neutral-300 py-2 text-xs text-[color:var(--muted)] hover:border-[color:var(--fern-700)] rounded-md">
              + Invite family to collaborate
            </button>
          </div>

          {/* Quick post */}
          <div className="bg-white rounded-xl border border-neutral-200 p-5">
            <div className="editorial-overline mb-3">Post a comment</div>
            <textarea rows="3" placeholder="Share feedback or ask a question…"
              className="w-full px-3 py-2 text-sm border border-neutral-200 rounded-md focus:outline-none focus:border-[color:var(--fern-700)]"/>
            <div className="mt-3 flex gap-2">
              <button className="flex-1 bg-[color:var(--fern-800)] text-white py-2 text-xs rounded-md">Post</button>
              <button className="p-2 border border-neutral-200 rounded-md" aria-label="Attach"><Icon name="camera" className="w-4 h-4"/></button>
            </div>
          </div>

          {/* Files */}
          <div className="bg-white rounded-xl border border-neutral-200 p-5">
            <div className="editorial-overline mb-3">Documents</div>
            <div className="space-y-2 text-sm">
              {['Quotation v3 (PDF)','Floor plan (PDF)','Material board (PDF)','Timeline (PDF)'].map(f=>(
                <a key={f} href="#" className="flex items-center gap-2 py-1.5 text-[color:var(--fern-800)] hover:underline">
                  <Icon name="layers" className="w-3 h-3"/>{f}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
