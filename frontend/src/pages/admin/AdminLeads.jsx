import { useState } from 'react';
import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import Icon from '../../components/Icon.jsx';
import StatCard from '../../components/admin/StatCard.jsx';

const initialStages = {
  'New Lead': [
    { n:'Vikas Reddy',   city:'Bangalore', service:'Full Home',     value:'₹18L', days:1 },
    { n:'Arun Kumar',    city:'Pune',      service:'Bedroom',       value:'₹3L',  days:2 },
    { n:'Sanya Dixit',   city:'Delhi NCR', service:'Modular Kitchen',value:'₹5L', days:1 },
  ],
  'Contacted': [
    { n:'Nisha Gupta',   city:'Mumbai',    service:'Modular Kitchen',value:'₹6L',  days:3 },
    { n:'Rahul Verma',   city:'Chennai',   service:'Full Home',     value:'₹22L', days:5 },
  ],
  'Consultation': [
    { n:'Priya Nair',    city:'Chennai',   service:'Full Home',     value:'₹18L', days:4 },
    { n:'Abhinav Jain',  city:'Jaipur',    service:'Bath',          value:'₹2L',  days:2 },
  ],
  'Site Visit': [
    { n:'Meera Suresh',  city:'Kochi',     service:'Full Home',     value:'₹16L', days:6 },
  ],
  'Quotation Sent': [
    { n:'Rohit Shah',    city:'Ahmedabad', service:'Full Home',     value:'₹24L', days:7 },
    { n:'Kavya Rao',     city:'Hyderabad', service:'Office',        value:'₹8L',  days:5 },
  ],
  'Won': [
    { n:'Ananya Mehra',  city:'Bangalore', service:'Full Home',     value:'₹18L', days:12 },
  ],
};

export default function AdminLeads() {
  const [view, setView] = useState('kanban');
  const [stages] = useState(initialStages);

  return (
    <>
      <AdminPageHead
        title="Leads & CRM"
        sub="Pipeline, follow-ups, assignments — convert leads into interior projects."
        actions={
          <>
            <div className="inline-flex border border-neutral-200 rounded-md overflow-hidden bg-white">
              <button onClick={()=>setView('kanban')} className={`px-3 py-2 text-sm ${view==='kanban'?'bg-[color:var(--fern-800)] text-white':''}`}>Kanban</button>
              <button onClick={()=>setView('table')} className={`px-3 py-2 text-sm ${view==='table'?'bg-[color:var(--fern-800)] text-white':''}`}>Table</button>
            </div>
            <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="plus" className="w-4 h-4" /> Add lead
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active leads"     value="128" delta="+24 this week" icon="chat"/>
        <StatCard label="Pipeline value"   value="₹2.84Cr" delta="+12%"       icon="rupee"/>
        <StatCard label="Conversion rate"  value="32.4%"  delta="+2.1%"       icon="spark"/>
        <StatCard label="Avg deal cycle"   value="28 days" trend="down" delta="−3 days" icon="calendar"/>
      </div>

      {view==='kanban' && (
        <div className="overflow-x-auto pb-4">
          <div className="inline-flex gap-4 min-w-full">
            {Object.entries(stages).map(([stage, leads]) => (
              <div key={stage} className="w-72 flex-shrink-0 bg-neutral-100 rounded-xl p-3">
                <div className="flex items-center justify-between px-2 mb-3">
                  <div className="text-xs uppercase tracking-widest font-medium text-[color:var(--ink)]">{stage}</div>
                  <span className="text-xs text-[color:var(--muted)] bg-white rounded-full px-2 py-0.5">{leads.length}</span>
                </div>
                <div className="space-y-2">
                  {leads.map((l, i) => (
                    <div key={i} className="bg-white rounded-lg p-3 border border-neutral-200 hover:border-[color:var(--fern-700)] cursor-move">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-medium text-sm">{l.n}</div>
                          <div className="text-xs text-[color:var(--muted)] mt-0.5 flex items-center gap-1">
                            <Icon name="pin" className="w-3 h-3" /> {l.city}
                          </div>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-[color:var(--fern-50)] text-[color:var(--fern-800)] flex items-center justify-center text-[10px] font-medium">{l.n[0]}</div>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-xs">
                        <span className="text-[color:var(--muted)]">{l.service}</span>
                        <span className="font-medium text-[color:var(--fern-800)]">{l.value}</span>
                      </div>
                      <div className="mt-2 pt-2 border-t border-neutral-100 flex items-center justify-between">
                        <span className="text-[10px] text-[color:var(--muted)]">{l.days}d in stage</span>
                        <div className="flex gap-1">
                          <button className="p-1 hover:bg-neutral-100 rounded"><Icon name="phone" className="w-3 h-3"/></button>
                          <button className="p-1 hover:bg-neutral-100 rounded"><Icon name="chat" className="w-3 h-3"/></button>
                        </div>
                      </div>
                    </div>
                  ))}
                  <button className="w-full py-2 border-2 border-dashed border-neutral-300 rounded-lg text-xs text-[color:var(--muted)] hover:border-[color:var(--fern-700)]">+ Add lead</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view==='table' && (
        <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[900px]">
              <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Lead</th>
                  <th className="px-4 py-3 text-left font-medium">Service</th>
                  <th className="px-4 py-3 text-left font-medium">City</th>
                  <th className="px-4 py-3 text-left font-medium">Value</th>
                  <th className="px-4 py-3 text-left font-medium">Stage</th>
                  <th className="px-4 py-3 text-left font-medium">Assigned</th>
                  <th className="px-4 py-3 text-left font-medium">Next follow-up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {Object.entries(stages).flatMap(([stage, leads]) => leads.map((l,i)=>(
                  <tr key={stage+i} className="hover:bg-neutral-50">
                    <td className="px-4 py-3 font-medium">{l.n}</td>
                    <td className="px-4 py-3">{l.service}</td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">{l.city}</td>
                    <td className="px-4 py-3 font-medium">{l.value}</td>
                    <td className="px-4 py-3"><span className="text-xs px-2 py-0.5 bg-[color:var(--fern-50)] text-[color:var(--fern-800)] rounded">{stage}</span></td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">Arjun V.</td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">Thu, 11 Dec</td>
                  </tr>
                )))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
