import { Link } from 'react-router-dom';
import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import BarChart, { LineChart, DonutChart } from '../../components/admin/BarChart.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import Icon from '../../components/Icon.jsx';

export default function AdminDashboard() {
  const recentOrders = [
    { id:'FRN-240812', c:'Ananya Mehra',   p:'₹89,998',  s:'Shipped',       d:'2 min ago' },
    { id:'FRN-240811', c:'Rohit Sharma',   p:'₹1,28,999',s:'Processing',    d:'14 min ago' },
    { id:'FRN-240810', c:'Devika Iyer',    p:'₹48,999',  s:'Manufacturing', d:'1 hr ago' },
    { id:'FRN-240809', c:'Kabir Khan',     p:'₹2,64,500',s:'Delivered',     d:'3 hr ago' },
    { id:'FRN-240808', c:'Meera Patel',    p:'₹32,999',  s:'Pending',       d:'5 hr ago' },
  ];

  const leads = [
    { n:'Vikas Reddy',   city:'Bangalore', service:'Full Home',       s:'Hot Lead' },
    { n:'Nisha Gupta',   city:'Mumbai',    service:'Modular Kitchen', s:'Qualified' },
    { n:'Arun Kumar',    city:'Pune',      service:'Bedroom',         s:'New' },
    { n:'Priya Nair',    city:'Chennai',   service:'Full Home',       s:'Site Visit' },
  ];

  return (
    <>
      <AdminPageHead
        title="Welcome back, Ritu"
        sub="Here's what's happening across Fern India today."
        actions={
          <>
            <select className="px-3 py-2 border border-neutral-200 rounded-md text-sm bg-white">
              <option>Last 7 days</option><option>Last 30 days</option><option>This month</option><option>This quarter</option>
            </select>
            <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="arrowDown" className="w-4 h-4" /> Export
            </button>
          </>
        }
      />

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Revenue"   value="₹48.6L"  delta="+12.4% vs last week" icon="rupee" />
        <StatCard label="Furniture Sales" value="₹32.1L"  delta="+8.2%"               icon="bag" />
        <StatCard label="Interior Revenue"value="₹16.5L"  delta="+18.7%"              icon="hammer" />
        <StatCard label="New Leads"       value="128"     delta="+24 today"           icon="chat" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Pending Orders"  value="42"      icon="truck" />
        <StatCard label="Active Projects" value="18"      icon="hammer" />
        <StatCard label="Low Stock SKUs"  value="7"       delta="Action required" trend="down" icon="layers" />
        <StatCard label="Support Tickets" value="23"      delta="4 urgent"        trend="down" icon="chat" />
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-neutral-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-display text-lg">Monthly sales</div>
              <div className="text-xs text-[color:var(--muted)]">₹ in lakhs · Last 12 months</div>
            </div>
            <div className="flex gap-1 text-xs">
              {['Furniture','Interior','Total'].map((t,i)=>(
                <button key={t} className={`px-3 py-1.5 rounded-md ${i===2?'bg-[color:var(--fern-800)] text-white':'bg-neutral-100'}`}>{t}</button>
              ))}
            </div>
          </div>
          <BarChart
            data={[22,28,34,30,38,42,36,46,52,48,54,62]}
            labels={['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']}
            height={240}
          />
        </div>
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="font-display text-lg">Revenue split</div>
          <div className="text-xs text-[color:var(--muted)]">This quarter</div>
          <div className="mt-5 flex items-center justify-center">
            <DonutChart segments={[
              {value:62, color:'#143826', label:'Furniture'},
              {value:28, color:'#b48a4a', label:'Interior'},
              {value:10, color:'#8a7a5c', label:'Services'},
            ]} size={160}/>
          </div>
          <div className="mt-5 space-y-2 text-sm">
            {[['Furniture','62%','#143826'],['Interior','28%','#b48a4a'],['Services','10%','#8a7a5c']].map(([l,v,c])=>(
              <div key={l} className="flex items-center justify-between">
                <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{background:c}}/>{l}</span>
                <span className="font-medium">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-display text-lg">Lead conversion</div>
              <div className="text-xs text-[color:var(--muted)]">Last 30 days</div>
            </div>
            <span className="text-sm font-medium text-[color:var(--fern-700)]">32.4% ↑</span>
          </div>
          <LineChart data={[12,18,14,22,19,28,26,32,30,38]} height={120}/>
          <div className="grid grid-cols-3 gap-3 mt-4 text-center">
            <div><div className="font-display text-lg">412</div><div className="text-[11px] text-[color:var(--muted)]">New leads</div></div>
            <div><div className="font-display text-lg">128</div><div className="text-[11px] text-[color:var(--muted)]">Qualified</div></div>
            <div><div className="font-display text-lg">42</div><div className="text-[11px] text-[color:var(--muted)]">Converted</div></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-display text-lg">Order trends</div>
              <div className="text-xs text-[color:var(--muted)]">Daily, last 14 days</div>
            </div>
            <span className="text-sm font-medium text-[color:var(--fern-700)]">+8.1% ↑</span>
          </div>
          <LineChart data={[24,28,22,30,34,28,32,38,42,36,44,48,46,52]} height={120} color="#b48a4a"/>
          <div className="grid grid-cols-3 gap-3 mt-4 text-center">
            <div><div className="font-display text-lg">486</div><div className="text-[11px] text-[color:var(--muted)]">Orders</div></div>
            <div><div className="font-display text-lg">₹8.2k</div><div className="text-[11px] text-[color:var(--muted)]">AOV</div></div>
            <div><div className="font-display text-lg">1.9%</div><div className="text-[11px] text-[color:var(--muted)]">Return rate</div></div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="font-display text-lg">Top performing</div>
          <div className="text-xs text-[color:var(--muted)]">This month</div>
          <div className="mt-4 space-y-3">
            {[
              {l:'Astor 3-seater Sofa',v:'₹12.8L',c:148},
              {l:'Modular Wardrobe',v:'₹9.6L',c:42},
              {l:'Kyoto Platform Bed',v:'₹7.2L',c:92},
              {l:'Aspen Recliner',v:'₹5.1L',c:38},
            ].map((p,i)=>(
              <div key={p.l} className="flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-6 h-6 rounded bg-[color:var(--fern-50)] flex items-center justify-center text-xs font-medium text-[color:var(--fern-800)]">{i+1}</div>
                  <div className="min-w-0">
                    <div className="text-sm truncate">{p.l}</div>
                    <div className="text-[11px] text-[color:var(--muted)]">{p.c} orders</div>
                  </div>
                </div>
                <div className="font-medium text-sm">{p.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent orders + leads */}
      <div className="grid lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <div className="p-5 flex items-center justify-between border-b border-neutral-100">
            <div>
              <div className="font-display text-lg">Recent orders</div>
              <div className="text-xs text-[color:var(--muted)]">Live feed</div>
            </div>
            <Link to="/admin/orders" className="text-sm text-[color:var(--fern-800)] font-medium flex items-center gap-1">View all <Icon name="arrow" className="w-3 h-3"/></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">Order</th>
                  <th className="px-5 py-3 text-left font-medium">Customer</th>
                  <th className="px-5 py-3 text-left font-medium">Amount</th>
                  <th className="px-5 py-3 text-left font-medium">Status</th>
                  <th className="px-5 py-3 text-left font-medium">When</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {recentOrders.map(o=>(
                  <tr key={o.id} className="hover:bg-neutral-50">
                    <td className="px-5 py-3 font-medium text-[color:var(--fern-800)]">{o.id}</td>
                    <td className="px-5 py-3">{o.c}</td>
                    <td className="px-5 py-3 font-medium">{o.p}</td>
                    <td className="px-5 py-3"><StatusBadge status={o.s}/></td>
                    <td className="px-5 py-3 text-[color:var(--muted)]">{o.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <div className="p-5 flex items-center justify-between border-b border-neutral-100">
            <div>
              <div className="font-display text-lg">New leads</div>
              <div className="text-xs text-[color:var(--muted)]">Assign to sales exec</div>
            </div>
            <Link to="/admin/leads" className="text-sm text-[color:var(--fern-800)] font-medium flex items-center gap-1">All <Icon name="arrow" className="w-3 h-3"/></Link>
          </div>
          <div className="divide-y divide-neutral-100">
            {leads.map(l => (
              <div key={l.n} className="p-4 hover:bg-neutral-50 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[color:var(--fern-50)] text-[color:var(--fern-800)] flex items-center justify-center text-sm font-medium flex-shrink-0">{l.n[0]}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{l.n}</div>
                  <div className="text-xs text-[color:var(--muted)] truncate">{l.service} · {l.city}</div>
                </div>
                <StatusBadge status={l.s}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
