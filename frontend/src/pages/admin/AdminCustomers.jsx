import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import Icon from '../../components/Icon.jsx';

const customers = [
  { n:'Ananya Mehra',   email:'ananya@example.com',   phone:'+91 98XXX 12345', city:'Bangalore', orders:4, spent:'₹2,84,500', projects:1, joined:'Jun 2024' },
  { n:'Rohit Sharma',   email:'rohit@example.com',    phone:'+91 98XXX 22233', city:'Pune',      orders:2, spent:'₹1,28,999', projects:0, joined:'Aug 2024' },
  { n:'Devika Iyer',    email:'devika@example.com',   phone:'+91 98XXX 33445', city:'Chennai',   orders:5, spent:'₹3,42,100', projects:1, joined:'Mar 2024' },
  { n:'Kabir Khan',     email:'kabir@example.com',    phone:'+91 98XXX 11998', city:'Gurugram',  orders:8, spent:'₹6,14,500', projects:2, joined:'Jan 2024' },
  { n:'Meera Patel',    email:'meera@example.com',    phone:'+91 98XXX 55667', city:'Mumbai',    orders:1, spent:'₹32,999',    projects:0, joined:'Nov 2024' },
  { n:'Siddharth Rao',  email:'sid@example.com',      phone:'+91 98XXX 77889', city:'Hyderabad', orders:3, spent:'₹1,84,500', projects:1, joined:'May 2024' },
  { n:'Nisha Reddy',    email:'nisha@example.com',    phone:'+91 98XXX 44556', city:'Delhi NCR', orders:6, spent:'₹4,72,999', projects:1, joined:'Feb 2024' },
];

export default function AdminCustomers() {
  return (
    <>
      <AdminPageHead
        title="Customers"
        sub="Complete customer database — orders, projects, support history."
        actions={
          <>
            <button className="px-4 py-2 border border-neutral-200 rounded-md text-sm flex items-center gap-2 bg-white">
              <Icon name="arrowDown" className="w-4 h-4" /> Export
            </button>
            <button className="px-4 py-2 border border-neutral-200 rounded-md text-sm flex items-center gap-2 bg-white">
              <Icon name="mail" className="w-4 h-4" /> Email campaign
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total customers" value="12,486" delta="+184 this month" icon="user"/>
        <StatCard label="Repeat buyers"   value="4,128"  delta="33% rate"        icon="heart"/>
        <StatCard label="Avg LTV"         value="₹42,600" delta="+6%"            icon="rupee"/>
        <StatCard label="Design customers"value="1,842"  delta="+68 this month" icon="hammer"/>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="p-4 flex items-center justify-between gap-3 border-b border-neutral-100">
          <div className="flex gap-2">
            {['All','With projects','VIP (>₹2L)','Dormant'].map(t=>(
              <button key={t} className={`px-3 py-1.5 text-xs rounded-full ${t==='All'?'bg-[color:var(--fern-800)] text-white':'bg-neutral-100'}`}>{t}</button>
            ))}
          </div>
          <div className="relative">
            <Icon name="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]" />
            <input placeholder="Search by name, email, phone…" className="pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-200 rounded-md text-sm w-64"/>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Customer</th>
                <th className="px-4 py-3 text-left font-medium">Contact</th>
                <th className="px-4 py-3 text-left font-medium">City</th>
                <th className="px-4 py-3 text-left font-medium">Orders</th>
                <th className="px-4 py-3 text-left font-medium">Spent</th>
                <th className="px-4 py-3 text-left font-medium">Projects</th>
                <th className="px-4 py-3 text-left font-medium">Joined</th>
                <th className="px-4 py-3 text-left font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {customers.map(c=>(
                <tr key={c.email} className="hover:bg-neutral-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[color:var(--fern-800)] text-white flex items-center justify-center text-sm font-medium">{c.n[0]}</div>
                      <div className="font-medium">{c.n}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">
                    <div>{c.email}</div>
                    <div className="text-xs">{c.phone}</div>
                  </td>
                  <td className="px-4 py-3">{c.city}</td>
                  <td className="px-4 py-3 font-medium">{c.orders}</td>
                  <td className="px-4 py-3 font-medium text-[color:var(--fern-800)]">{c.spent}</td>
                  <td className="px-4 py-3">
                    {c.projects > 0 ? <span className="text-xs px-2 py-0.5 bg-[color:var(--fern-50)] text-[color:var(--fern-800)] rounded">{c.projects} active</span> : <span className="text-xs text-[color:var(--muted)]">—</span>}
                  </td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{c.joined}</td>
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
