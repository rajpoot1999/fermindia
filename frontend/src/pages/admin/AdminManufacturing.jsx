import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import Icon from '../../components/Icon.jsx';

const workOrders = [
  { id:'WO-5842', product:'Modular Wardrobe — 8ft', qty:1, order:'FRN-240811', stage:'Cutting',     done:25, eta:'12 Dec', team:'Line 2' },
  { id:'WO-5841', product:'Kitchen Cabinet Set',    qty:12,order:'FRN-240810', stage:'Assembly',    done:62, eta:'14 Dec', team:'Line 1' },
  { id:'WO-5840', product:'Astor Sofa Frame',       qty:4, order:'FRN-240809', stage:'Finishing',   done:85, eta:'10 Dec', team:'Line 3' },
  { id:'WO-5839', product:'Platform Bed — King',    qty:2, order:'FRN-240808', stage:'Packaging',   done:95, eta:'9 Dec',  team:'Line 1' },
  { id:'WO-5838', product:'Oak Dining Table',       qty:1, order:'FRN-240807', stage:'Quality Check',done:88, eta:'11 Dec',team:'QA' },
];

export default function AdminManufacturing() {
  return (
    <>
      <AdminPageHead
        title="Manufacturing"
        sub="Factory floor — work orders, production stages, capacity planning."
        actions={
          <>
            <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="plus" className="w-4 h-4" /> Create work order
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active WOs"        value="47"  icon="hammer"/>
        <StatCard label="On schedule"       value="91%" delta="+4%" icon="check"/>
        <StatCard label="Line utilisation"  value="84%" icon="office"/>
        <StatCard label="Quality pass rate" value="98.2%" delta="+0.6%" icon="shield"/>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        {[
          {name:'Line 1 — Modular',   util:92, orders:18, color:'#143826'},
          {name:'Line 2 — Wardrobes', util:78, orders:12, color:'#b48a4a'},
          {name:'Line 3 — Upholstery',util:84, orders:17, color:'#2a6b48'},
        ].map(l=>(
          <div key={l.name} className="bg-white rounded-xl border border-neutral-200 p-5">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-medium">{l.name}</div>
                <div className="text-xs text-[color:var(--muted)] mt-0.5">{l.orders} active work orders</div>
              </div>
              <span className="font-display text-xl" style={{color:l.color}}>{l.util}%</span>
            </div>
            <div className="mt-3 w-full h-2 bg-neutral-100 rounded-full">
              <div className="h-full rounded-full" style={{width:`${l.util}%`,background:l.color}}/>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-neutral-100">
          <div className="font-display text-lg">Active work orders</div>
          <div className="flex gap-2">
            {['All','Cutting','Assembly','Finishing','QC','Packaging'].map(t=>(
              <button key={t} className={`px-3 py-1.5 text-xs rounded-full ${t==='All'?'bg-[color:var(--fern-800)] text-white':'bg-neutral-100'}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
              <tr>
                <th className="px-4 py-3 text-left font-medium">WO ID</th>
                <th className="px-4 py-3 text-left font-medium">Product</th>
                <th className="px-4 py-3 text-left font-medium">Qty</th>
                <th className="px-4 py-3 text-left font-medium">Linked order</th>
                <th className="px-4 py-3 text-left font-medium">Stage</th>
                <th className="px-4 py-3 text-left font-medium">Progress</th>
                <th className="px-4 py-3 text-left font-medium">ETA</th>
                <th className="px-4 py-3 text-left font-medium">Line</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {workOrders.map(w=>(
                <tr key={w.id} className="hover:bg-neutral-50">
                  <td className="px-4 py-3 font-mono text-[color:var(--fern-800)] font-medium">{w.id}</td>
                  <td className="px-4 py-3">{w.product}</td>
                  <td className="px-4 py-3">{w.qty}</td>
                  <td className="px-4 py-3 font-mono text-xs">{w.order}</td>
                  <td className="px-4 py-3"><StatusBadge status={w.stage}/></td>
                  <td className="px-4 py-3">
                    <div className="w-32">
                      <div className="h-1.5 bg-neutral-100 rounded-full">
                        <div className="h-full bg-[color:var(--fern-700)] rounded-full" style={{width:`${w.done}%`}}/>
                      </div>
                      <div className="text-[10px] text-[color:var(--muted)] mt-1">{w.done}%</div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{w.eta}</td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{w.team}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
