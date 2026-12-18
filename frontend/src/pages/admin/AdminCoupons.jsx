import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import Icon from '../../components/Icon.jsx';

const coupons = [
  { code:'FERN10',   type:'Percentage',  discount:'10%',         min:'₹25,000',  used:142, limit:500, exp:'31 Dec 2026', s:'Active' },
  { code:'DIWALI25', type:'Percentage',  discount:'25%',         min:'₹1,00,000',used:48,  limit:100, exp:'15 Nov 2026', s:'Cancelled' },
  { code:'NEWYEAR5000',type:'Fixed',     discount:'₹5,000',      min:'₹50,000',  used:28,  limit:200, exp:'10 Jan 2027', s:'Active' },
  { code:'KITCHEN15',type:'Category',    discount:'15% kitchen', min:'₹75,000',  used:82,  limit:300, exp:'28 Feb 2027', s:'Active' },
  { code:'REFER500', type:'Referral',    discount:'₹500',        min:'₹10,000',  used:412, limit:'∞', exp:'Ongoing',     s:'Active' },
];

export default function AdminCoupons() {
  return (
    <>
      <AdminPageHead
        title="Coupons & discounts"
        sub="Create and manage promotional campaigns."
        actions={
          <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
            <Icon name="plus" className="w-4 h-4" /> Create coupon
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active coupons"  value="18"      icon="tag"/>
        <StatCard label="Used this month" value="712"     delta="+24%" icon="bag"/>
        <StatCard label="Discount given"  value="₹4.8L"   icon="rupee"/>
        <StatCard label="Revenue driven"  value="₹28.6L"  delta="6x ROI" icon="spark"/>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Code</th>
                <th className="px-4 py-3 text-left font-medium">Type</th>
                <th className="px-4 py-3 text-left font-medium">Discount</th>
                <th className="px-4 py-3 text-left font-medium">Min order</th>
                <th className="px-4 py-3 text-left font-medium">Usage</th>
                <th className="px-4 py-3 text-left font-medium">Expires</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {coupons.map(c=>(
                <tr key={c.code} className="hover:bg-neutral-50">
                  <td className="px-4 py-3">
                    <span className="font-mono text-xs bg-[color:var(--fern-50)] text-[color:var(--fern-800)] px-2 py-1 rounded font-medium">{c.code}</span>
                  </td>
                  <td className="px-4 py-3">{c.type}</td>
                  <td className="px-4 py-3 font-medium text-[color:var(--fern-800)]">{c.discount}</td>
                  <td className="px-4 py-3">{c.min}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs">{c.used} / {c.limit}</span>
                      {typeof c.limit === 'number' && (
                        <div className="w-16 h-1 bg-neutral-100 rounded-full">
                          <div className="h-full bg-[color:var(--fern-700)] rounded-full" style={{width:`${(c.used/c.limit)*100}%`}}/>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{c.exp}</td>
                  <td className="px-4 py-3"><StatusBadge status={c.s}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
