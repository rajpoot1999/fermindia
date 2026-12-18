import Icon from '../../components/Icon.jsx';
import RoomImg from '../../components/RoomImg.jsx';

export default function MyProjects() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-[color:var(--fern-900)]">My interior projects</h1>
          <p className="text-sm text-[color:var(--muted)] mt-1">Track milestones, review designs, approve quotations.</p>
        </div>
        <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
          <Icon name="plus" className="w-4 h-4" /> New project
        </button>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="relative h-40">
          <RoomImg palette={['#e4d9bf','#4b5d4f','#2a3a2b']} vibe="living" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex justify-between items-end text-white">
            <div>
              <div className="text-xs uppercase tracking-widest text-white/70">Full Home · 3 BHK</div>
              <div className="font-display text-2xl mt-1">Prestige Lakeside</div>
            </div>
            <span className="bg-[color:var(--gold)] text-white text-[11px] uppercase tracking-widest px-2 py-1 rounded">Active</span>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {[['Designer','Ritu Khandelwal'],['Start date','20 Nov 2026'],['ETA handover','7 Jan 2027'],['Budget','₹18L']].map(([k,v])=>(
              <div key={k}>
                <div className="text-xs text-[color:var(--muted)]">{k}</div>
                <div className="font-medium mt-0.5">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-[color:var(--muted)]">Progress</span>
              <span className="font-medium">37% · Design Review stage</span>
            </div>
            <div className="w-full h-2 bg-neutral-100 rounded-full">
              <div className="h-full bg-[color:var(--fern-800)] rounded-full" style={{width:'37%'}}/>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-3">
            {[
              {i:'calendar',t:'Next milestone',v:'Design approval · Thu'},
              {i:'rupee',t:'Payment status',v:'Advance paid · ₹4.5L due on manufacturing'},
              {i:'chat',t:'Messages',v:'3 unread · 2 approvals pending'},
            ].map(x=>(
              <div key={x.t} className="p-4 bg-[color:var(--sand-50)] rounded-lg">
                <Icon name={x.i} className="w-4 h-4 text-[color:var(--fern-800)]" />
                <div className="text-xs text-[color:var(--muted)] mt-2">{x.t}</div>
                <div className="text-sm font-medium mt-0.5">{x.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button className="btn-primary px-4 py-2 rounded-md text-sm">Review designs</button>
            <button className="border border-[color:var(--fern-800)] text-[color:var(--fern-800)] px-4 py-2 rounded-md text-sm">Message designer</button>
            <button className="border border-neutral-200 px-4 py-2 rounded-md text-sm">Download quotation</button>
          </div>
        </div>
      </div>
    </div>
  );
}
