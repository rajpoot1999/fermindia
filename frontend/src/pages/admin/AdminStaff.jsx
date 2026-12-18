import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import Icon from '../../components/Icon.jsx';

const staff = [
  { n:'Ritu Khandelwal',  role:'Super Admin',         dept:'Design',          city:'Mumbai',    last:'2 min ago' },
  { n:'Arjun Verma',      role:'Design Manager',      dept:'Design',          city:'Bangalore', last:'10 min ago' },
  { n:'Sanjay Pandey',    role:'Project Manager',     dept:'Projects',        city:'Bangalore', last:'1 hr ago' },
  { n:'Priya Menon',      role:'E-commerce Manager',  dept:'Commerce',        city:'Mumbai',    last:'3 hr ago' },
  { n:'Vikram Singh',     role:'Manufacturing Head',  dept:'Factory',         city:'Bangalore', last:'1 day ago' },
  { n:'Nisha Kapoor',     role:'CRM Executive',       dept:'Sales',           city:'Delhi NCR', last:'Just now' },
  { n:'Amit Rao',         role:'Delivery Coordinator',dept:'Operations',      city:'Chennai',   last:'5 hr ago' },
  { n:'Deepa Thomas',     role:'Support Executive',   dept:'Customer Care',   city:'Kochi',     last:'15 min ago' },
];

const roles = [
  { r:'Super Admin',       count:2,  permissions:'Full access' },
  { r:'Operations Admin',  count:4,  permissions:'All except billing' },
  { r:'E-commerce Manager',count:3,  permissions:'Products, orders, inventory' },
  { r:'Inventory Manager', count:6,  permissions:'Inventory, suppliers' },
  { r:'Manufacturing Mgr', count:2,  permissions:'Factory, work orders' },
  { r:'Interior PM',       count:12, permissions:'Projects, designs, approvals' },
  { r:'Sales Executive',   count:18, permissions:'Leads, CRM' },
  { r:'Designer',          count:48, permissions:'Designs, projects assigned' },
  { r:'Finance Manager',   count:3,  permissions:'Payments, invoices' },
  { r:'Support Exec',      count:8,  permissions:'Tickets, customer data' },
];

export default function AdminStaff() {
  return (
    <>
      <AdminPageHead
        title="Staff & roles"
        sub="Employees, permissions, department access."
        actions={
          <>
            <button className="px-4 py-2 border border-neutral-200 rounded-md text-sm flex items-center gap-2 bg-white">
              <Icon name="shield" className="w-4 h-4" /> Manage roles
            </button>
            <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="plus" className="w-4 h-4" /> Add employee
            </button>
          </>
        }
      />

      <div className="grid lg:grid-cols-[1fr_380px] gap-6">
        <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <div className="p-4 border-b border-neutral-100 font-display text-lg">Employees</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[700px]">
              <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Name</th>
                  <th className="px-4 py-3 text-left font-medium">Role</th>
                  <th className="px-4 py-3 text-left font-medium">Department</th>
                  <th className="px-4 py-3 text-left font-medium">City</th>
                  <th className="px-4 py-3 text-left font-medium">Last active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {staff.map(s=>(
                  <tr key={s.n} className="hover:bg-neutral-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[color:var(--fern-800)] text-white flex items-center justify-center text-xs font-medium">{s.n.split(' ').map(x=>x[0]).join('')}</div>
                        <span className="font-medium">{s.n}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{s.role}</td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">{s.dept}</td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">{s.city}</td>
                    <td className="px-4 py-3 text-xs text-[color:var(--muted)]">{s.last}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <div className="p-4 border-b border-neutral-100 flex items-center justify-between">
            <div className="font-display text-lg">Roles</div>
            <button className="text-xs text-[color:var(--fern-800)] font-medium">Manage</button>
          </div>
          <div className="divide-y divide-neutral-100">
            {roles.map(r=>(
              <div key={r.r} className="p-4 hover:bg-neutral-50">
                <div className="flex items-center justify-between">
                  <div className="font-medium text-sm">{r.r}</div>
                  <span className="text-xs bg-neutral-100 px-2 py-0.5 rounded">{r.count}</span>
                </div>
                <div className="text-xs text-[color:var(--muted)] mt-1">{r.permissions}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
