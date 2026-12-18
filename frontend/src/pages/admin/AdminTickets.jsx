import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import Icon from '../../components/Icon.jsx';

const tickets = [
  { id:'TKT-2041', c:'Ananya Mehra',   sub:'Delivery delay query',               cat:'Delivery',   p:'High',   s:'Open',     a:'Deepa T.',  age:'2 hr' },
  { id:'TKT-2040', c:'Rohit Sharma',   sub:'Wardrobe shutter alignment',         cat:'Service',    p:'Urgent', s:'Open',     a:'Deepa T.',  age:'4 hr' },
  { id:'TKT-2039', c:'Devika Iyer',    sub:'Invoice GST clarification',          cat:'Billing',    p:'Low',    s:'Open',     a:'Amit R.',   age:'1 day' },
  { id:'TKT-2038', c:'Kabir Khan',     sub:'Request for additional samples',     cat:'Design',     p:'Medium', s:'Processing', a:'Arjun V.', age:'2 days' },
  { id:'TKT-2037', c:'Meera Patel',    sub:'Website login not working',          cat:'Technical',  p:'Medium', s:'Resolved', a:'Tech Team', age:'3 days' },
];

export default function AdminTickets() {
  return (
    <>
      <AdminPageHead
        title="Support tickets"
        sub="Customer requests, assignments, SLAs."
        actions={
          <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
            <Icon name="plus" className="w-4 h-4" /> New ticket
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Open tickets"   value="23" delta="4 urgent" trend="down" icon="chat"/>
        <StatCard label="Avg response"   value="48 min" delta="−12 min" icon="arrow"/>
        <StatCard label="Resolved today" value="18" delta="+6" icon="check"/>
        <StatCard label="CSAT"           value="4.6/5" delta="+0.2" icon="star"/>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-neutral-100">
          <div className="flex gap-2">
            {['All','Urgent','Open','Processing','Resolved'].map(t=>(
              <button key={t} className={`px-3 py-1.5 text-xs rounded-full ${t==='All'?'bg-[color:var(--fern-800)] text-white':'bg-neutral-100'}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Ticket</th>
                <th className="px-4 py-3 text-left font-medium">Customer</th>
                <th className="px-4 py-3 text-left font-medium">Subject</th>
                <th className="px-4 py-3 text-left font-medium">Category</th>
                <th className="px-4 py-3 text-left font-medium">Priority</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Assigned</th>
                <th className="px-4 py-3 text-left font-medium">Age</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {tickets.map(t=>(
                <tr key={t.id} className="hover:bg-neutral-50">
                  <td className="px-4 py-3 font-mono text-[color:var(--fern-800)] font-medium">{t.id}</td>
                  <td className="px-4 py-3">{t.c}</td>
                  <td className="px-4 py-3">{t.sub}</td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{t.cat}</td>
                  <td className="px-4 py-3"><StatusBadge status={t.p}/></td>
                  <td className="px-4 py-3"><StatusBadge status={t.s}/></td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{t.a}</td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{t.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
