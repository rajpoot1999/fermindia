import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import FurnitureImg from '../../components/FurnitureImg.jsx';

const pieces = [
  {
    name:'Astor 3-seater Sofa', type:'sofa', purchased:'Jun 2024', warrantyEnds:'Jun 2034',
    status:'In warranty · 8 yrs left', nextCare:'Fabric clean · Mar 2027', serviceLog:2,
  },
  {
    name:'Kyoto Platform Bed', type:'bed', purchased:'Aug 2024', warrantyEnds:'Aug 2034',
    status:'In warranty · 8 yrs left', nextCare:'Frame polish · Aug 2027', serviceLog:0,
  },
  {
    name:'Nara Dining Table', type:'table', purchased:'Jan 2024', warrantyEnds:'Jan 2034',
    status:'In warranty · 7 yrs left', nextCare:'Wax treatment · due now', serviceLog:1, due:true,
  },
  {
    name:'Luna Cabinet', type:'cabinet', purchased:'Mar 2023', warrantyEnds:'Mar 2028',
    status:'In warranty · 1 yr left', nextCare:'Hinge tune · Jun 2027', serviceLog:3,
  },
];

export default function LifetimePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl text-[color:var(--fern-900)]">Furniture lifetime</h1>
        <p className="text-sm text-[color:var(--muted)] mt-1">Every piece you own. Warranty, care, service history.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl p-4 border border-neutral-200">
          <div className="text-[11px] uppercase tracking-widest text-[color:var(--muted)]">Owned pieces</div>
          <div className="font-display text-2xl mt-2">12</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-neutral-200">
          <div className="text-[11px] uppercase tracking-widest text-[color:var(--muted)]">In warranty</div>
          <div className="font-display text-2xl mt-2">11</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-neutral-200">
          <div className="text-[11px] uppercase tracking-widest text-[color:var(--muted)]">Care due</div>
          <div className="font-display text-2xl mt-2 text-[color:var(--rust)]">1</div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-neutral-200">
          <div className="text-[11px] uppercase tracking-widest text-[color:var(--muted)]">Service visits</div>
          <div className="font-display text-2xl mt-2">6</div>
        </div>
      </div>

      <div className="space-y-4">
        {pieces.map((p,i)=>(
          <div key={i} className="bg-white rounded-xl border border-neutral-200 p-5">
            <div className="grid md:grid-cols-[88px_1fr_auto] gap-5 items-start">
              <div className="w-20 h-20 bg-[color:var(--sand-50)]"><FurnitureImg type={p.type} bg="#efe6d4"/></div>
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="font-display text-xl text-[color:var(--fern-900)]">{p.name}</h3>
                  <span className="text-[11px] uppercase tracking-widest bg-[color:var(--fern-50)] text-[color:var(--fern-800)] px-2 py-0.5 rounded">{p.status}</span>
                  {p.due && <span className="text-[11px] uppercase tracking-widest bg-amber-100 text-amber-800 px-2 py-0.5 rounded">Due</span>}
                </div>
                <div className="text-sm text-[color:var(--muted)]">Purchased {p.purchased} · Warranty until {p.warrantyEnds}</div>
                <div className="mt-3 text-sm flex items-center gap-2">
                  <Icon name="calendar" className="w-4 h-4 text-[color:var(--muted)]"/>
                  Next care: <span className={p.due ? 'font-medium text-[color:var(--rust)]' : 'font-medium'}>{p.nextCare}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button className="text-xs px-3 py-1.5 border border-[color:var(--fern-800)] text-[color:var(--fern-800)] rounded-md flex items-center justify-center gap-1.5">
                  <Icon name="hammer" className="w-3 h-3"/> Request service
                </button>
                <button className="text-xs px-3 py-1.5 border border-neutral-200 rounded-md">Download warranty</button>
                <button className="text-xs px-3 py-1.5 border border-neutral-200 rounded-md">Care guide</button>
                <Link to="/account/exchange" className="text-xs px-3 py-1.5 border border-neutral-200 rounded-md text-center">Upgrade / exchange</Link>
              </div>
            </div>
            {p.serviceLog > 0 && (
              <div className="mt-4 pt-4 border-t border-neutral-100 text-xs text-[color:var(--muted)] flex items-center gap-4">
                <Icon name="layers" className="w-3 h-3"/>
                <span>{p.serviceLog} service {p.serviceLog === 1 ? 'visit' : 'visits'} on record</span>
                <button className="ml-auto text-[color:var(--fern-800)] font-medium hover:underline">View history →</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
