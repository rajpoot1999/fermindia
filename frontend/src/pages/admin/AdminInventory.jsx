import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import Icon from '../../components/Icon.jsx';

const items = [
  { sku:'FRN-SOF-1001', name:'Astor 3-seater Sofa',  warehouse:'Bangalore', inStock:12, reserved:3,  low:5,  status:'In stock' },
  { sku:'FRN-BED-1002', name:'Kyoto Platform Bed',   warehouse:'Mumbai',    inStock:0,  reserved:0,  low:4,  status:'Out of stock' },
  { sku:'FRN-WAR-1003', name:'Modular Wardrobe',     warehouse:'Bangalore', inStock:42, reserved:12, low:10, status:'In stock' },
  { sku:'FRN-CHA-1004', name:'Hugo Lounge Chair',    warehouse:'Delhi',     inStock:8,  reserved:2,  low:10, status:'Low stock' },
  { sku:'FRN-TAB-1005', name:'Nara Dining Table',    warehouse:'Chennai',   inStock:3,  reserved:1,  low:5,  status:'Low stock' },
];

export default function AdminInventory() {
  return (
    <>
      <AdminPageHead
        title="Inventory"
        sub="Stock across 6 warehouses — reservations, alerts, movements."
        actions={
          <>
            <button className="px-4 py-2 border border-neutral-200 rounded-md text-sm flex items-center gap-2 bg-white">
              <Icon name="arrowDown" className="w-4 h-4" /> Import CSV
            </button>
            <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="plus" className="w-4 h-4" /> Stock adjustment
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total SKUs"     value="2,436" icon="layers"/>
        <StatCard label="Low stock"      value="187"   delta="Review alerts" trend="down" icon="layers"/>
        <StatCard label="Out of stock"   value="23"    trend="down" icon="layers"/>
        <StatCard label="Inventory value"value="₹14.2Cr" icon="rupee"/>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="p-4 flex items-center justify-between border-b border-neutral-100">
          <div className="flex gap-2">
            {['All warehouses','Bangalore','Mumbai','Delhi','Chennai','Pune','Hyderabad'].map((t,i)=>(
              <button key={t} className={`px-3 py-1.5 text-xs rounded-full whitespace-nowrap ${i===0?'bg-[color:var(--fern-800)] text-white':'bg-neutral-100'}`}>{t}</button>
            ))}
          </div>
          <div className="relative">
            <Icon name="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]" />
            <input placeholder="SKU or product…" className="pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-200 rounded-md text-sm w-56"/>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
              <tr>
                <th className="px-4 py-3 text-left font-medium">SKU</th>
                <th className="px-4 py-3 text-left font-medium">Product</th>
                <th className="px-4 py-3 text-left font-medium">Warehouse</th>
                <th className="px-4 py-3 text-left font-medium">In stock</th>
                <th className="px-4 py-3 text-left font-medium">Reserved</th>
                <th className="px-4 py-3 text-left font-medium">Available</th>
                <th className="px-4 py-3 text-left font-medium">Low threshold</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {items.map(i=>(
                <tr key={i.sku} className="hover:bg-neutral-50">
                  <td className="px-4 py-3 font-mono text-xs text-[color:var(--fern-800)]">{i.sku}</td>
                  <td className="px-4 py-3 font-medium">{i.name}</td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{i.warehouse}</td>
                  <td className="px-4 py-3">{i.inStock}</td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{i.reserved}</td>
                  <td className="px-4 py-3 font-medium">{i.inStock - i.reserved}</td>
                  <td className="px-4 py-3 text-[color:var(--muted)]">{i.low}</td>
                  <td className="px-4 py-3"><StatusBadge status={i.status}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
