import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import RoomImg from '../../components/RoomImg.jsx';
import Icon from '../../components/Icon.jsx';

const designs = [
  { t:'Living room — v3',   project:'Prestige Lakeside', des:'Ritu K.',      s:'Pending',   date:'3 hr ago',  palette:['#efe2c9','#4b5d4f','#2a3a2b'], vibe:'living' },
  { t:'Master bedroom — v2',project:'Lodha Belmondo',    des:'Arjun V.',     s:'Approved',  date:'1 day ago', palette:['#f0e4c8','#8a6f52','#3a2a1c'], vibe:'bedroom' },
  { t:'Kitchen — v5',       project:'Brigade Gateway',   des:'Meera P.',     s:'Processing',date:'5 hr ago',  palette:['#eaddc1','#7b7055','#2a2a2a'], vibe:'kitchen' },
  { t:'Bath — v1',          project:'Prestige Finsbury', des:'Siddharth B.', s:'Pending',   date:'2 days ago',palette:['#dde8ea','#6f8f8b','#243031'], vibe:'bath' },
];

export default function AdminDesigns() {
  return (
    <>
      <AdminPageHead
        title="Designs & approvals"
        sub="Upload design versions, share with customers, track approvals."
        actions={
          <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
            <Icon name="plus" className="w-4 h-4" /> Upload design
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Pending approval" value="18" icon="palette"/>
        <StatCard label="Approved (30d)"   value="42" delta="+12" icon="check"/>
        <StatCard label="Revision cycles"  value="2.3 avg" icon="layers"/>
        <StatCard label="Design-to-approval"value="4.2 days" delta="−0.8" icon="arrow"/>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {designs.map((d,i)=>(
          <div key={i} className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
            <div className="aspect-[4/3]">
              <RoomImg palette={d.palette} vibe={d.vibe}/>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between">
                <StatusBadge status={d.s}/>
                <span className="text-[10px] text-[color:var(--muted)]">{d.date}</span>
              </div>
              <div className="font-display text-lg mt-2 text-[color:var(--fern-900)]">{d.t}</div>
              <div className="text-xs text-[color:var(--muted)] mt-1">{d.project} · by {d.des}</div>
              <div className="mt-3 flex gap-2">
                <button className="flex-1 text-xs py-1.5 bg-[color:var(--fern-800)] text-white rounded-md">View</button>
                <button className="text-xs py-1.5 px-3 border border-neutral-200 rounded-md">Share</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
