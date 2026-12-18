import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import Icon from '../../components/Icon.jsx';

const suppliers = [
  { n:'Bharat Plywood Co.',     cat:'Plywood & boards',    city:'Bangalore', rating:4.8, open:'₹4.2L', terms:'30 days' },
  { n:'Hettich Hardware India', cat:'Hardware',            city:'Mumbai',    rating:4.9, open:'₹2.8L', terms:'45 days' },
  { n:'Fabrica Upholstery',     cat:'Fabrics',             city:'Jaipur',    rating:4.6, open:'₹1.4L', terms:'30 days' },
  { n:'Sheesham Sources Ltd',   cat:'Solid wood',          city:'Jodhpur',   rating:4.7, open:'₹6.8L', terms:'60 days' },
  { n:'PaintPro Industries',    cat:'Paints & finishes',   city:'Pune',      rating:4.5, open:'₹0.8L', terms:'15 days' },
];

export default function AdminSuppliers() {
  return (
    <>
      <AdminPageHead
        title="Suppliers"
        sub="Vendor database, POs, payments, performance."
        actions={
          <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
            <Icon name="plus" className="w-4 h-4" /> Add supplier
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active suppliers" value="42" icon="user"/>
        <StatCard label="Open POs"         value="38" icon="layers"/>
        <StatCard label="Outstanding"      value="₹28.4L" icon="rupee"/>
        <StatCard label="On-time rate"     value="92%" delta="+3%" icon="check"/>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[800px]">
            <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Supplier</th>
                <th className="px-4 py-3 text-left font-medium">Category</th>
                <th className="px-4 py-3 text-left font-medium">City</th>
                <th className="px-4 py-3 text-left font-medium">Rating</th>
                <th className="px-4 py-3 text-left font-medium">Open balance</th>
                <th className="px-4 py-3 text-left font-medium">Credit terms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {suppliers.map(s=>(
                <tr key={s.n} className="hover:bg-neutral-50">
                  <td className="px-4 py-3 font-medium">{s.n}</td>
                  <td className="px-4 py-3">{s.cat}</td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{s.city}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1">
                      <Icon name="star" className="w-3 h-3 text-[color:var(--gold)]" stroke="none"/>
                      {s.rating}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-[color:var(--fern-800)]">{s.open}</td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{s.terms}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
