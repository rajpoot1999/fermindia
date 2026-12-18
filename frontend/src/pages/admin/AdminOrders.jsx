import { useState } from 'react';
import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import Icon from '../../components/Icon.jsx';

const orders = [
  { id:'FRN-240812', c:'Ananya Mehra',   city:'Bangalore', total:89998,  items:2, s:'Shipped',       pay:'Paid',    date:'8 Dec 2026' },
  { id:'FRN-240811', c:'Rohit Sharma',   city:'Pune',      total:128999, items:1, s:'Processing',    pay:'Paid',    date:'8 Dec 2026' },
  { id:'FRN-240810', c:'Devika Iyer',    city:'Chennai',   total:48999,  items:1, s:'Manufacturing', pay:'Paid',    date:'7 Dec 2026' },
  { id:'FRN-240809', c:'Kabir Khan',     city:'Gurugram',  total:264500, items:4, s:'Delivered',     pay:'Paid',    date:'6 Dec 2026' },
  { id:'FRN-240808', c:'Meera Patel',    city:'Mumbai',    total:32999,  items:1, s:'Pending',       pay:'Pending', date:'6 Dec 2026' },
  { id:'FRN-240807', c:'Siddharth Rao',  city:'Hyderabad', total:184500, items:3, s:'Cancelled',     pay:'Pending', date:'5 Dec 2026' },
  { id:'FRN-240806', c:'Nisha Reddy',    city:'Delhi NCR', total:72999,  items:2, s:'Delivered',     pay:'Paid',    date:'5 Dec 2026' },
  { id:'FRN-240805', c:'Vikram Singh',   city:'Jaipur',    total:98500,  items:2, s:'Shipped',       pay:'Paid',    date:'4 Dec 2026' },
];

export default function AdminOrders() {
  const [tab, setTab] = useState('All');
  const tabs = ['All','Pending','Processing','Manufacturing','Shipped','Delivered','Cancelled'];

  return (
    <>
      <AdminPageHead
        title="Orders"
        sub="View, assign, process and track all customer orders."
        actions={
          <>
            <button className="px-4 py-2 border border-neutral-200 rounded-md text-sm flex items-center gap-2 bg-white">
              <Icon name="arrowDown" className="w-4 h-4" /> Export
            </button>
            <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="plus" className="w-4 h-4" /> Manual order
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total orders"       value="486"      delta="+12 today"   icon="bag"/>
        <StatCard label="Orders revenue"     value="₹38.2L"   delta="+8.1%"       icon="rupee"/>
        <StatCard label="Pending shipment"   value="42"       icon="truck"/>
        <StatCard label="Avg order value"    value="₹8,246"   delta="+2.3%"       icon="layers"/>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="p-4 flex items-center justify-between gap-3 flex-wrap border-b border-neutral-100">
          <div className="flex gap-1 overflow-x-auto scroll-x">
            {tabs.map(t=>(
              <button key={t} onClick={()=>setTab(t)} className={`px-3 py-1.5 text-xs rounded-md whitespace-nowrap ${tab===t?'bg-[color:var(--fern-800)] text-white':'hover:bg-neutral-100'}`}>{t}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Icon name="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]" />
              <input placeholder="Order ID or customer…" className="pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-200 rounded-md text-sm w-56"/>
            </div>
            <select className="px-3 py-2 border border-neutral-200 rounded-md text-sm bg-white">
              <option>Last 30 days</option><option>This month</option><option>This quarter</option><option>All time</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Order ID</th>
                <th className="px-4 py-3 text-left font-medium">Customer</th>
                <th className="px-4 py-3 text-left font-medium">City</th>
                <th className="px-4 py-3 text-left font-medium">Items</th>
                <th className="px-4 py-3 text-left font-medium">Total</th>
                <th className="px-4 py-3 text-left font-medium">Payment</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Date</th>
                <th className="px-4 py-3 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {orders.map(o=>(
                <tr key={o.id} className="hover:bg-neutral-50">
                  <td className="px-4 py-3 font-medium text-[color:var(--fern-800)]">{o.id}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[color:var(--fern-50)] text-[color:var(--fern-800)] flex items-center justify-center text-xs font-medium">{o.c[0]}</div>
                      {o.c}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{o.city}</td>
                  <td className="px-4 py-3">{o.items}</td>
                  <td className="px-4 py-3 font-medium">₹{o.total.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3"><StatusBadge status={o.pay}/></td>
                  <td className="px-4 py-3"><StatusBadge status={o.s}/></td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{o.date}</td>
                  <td className="px-4 py-3">
                    <button className="text-sm text-[color:var(--fern-800)] font-medium">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
