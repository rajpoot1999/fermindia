import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import FurnitureImg from '../../components/FurnitureImg.jsx';

const orders = [
  { id:'FRN-240812', date:'8 Dec 2026', status:'Shipped',       etd:'12 Dec',    total:'₹89,998', items:[{name:'Astor 3-seater Sofa',type:'sofa'},{name:'Ember Coffee Table',type:'table'}] },
  { id:'FRN-239401', date:'2 Dec 2026', status:'Manufacturing', etd:'22 Dec',    total:'₹1,28,999', items:[{name:'Fern Modular Wardrobe',type:'wardrobe'}] },
  { id:'FRN-238992', date:'24 Nov 2026', status:'Delivered',    etd:'1 Dec',     total:'₹48,999', items:[{name:'Kyoto Platform Bed',type:'bed'}] },
];

const statusColor = {
  'Delivered': 'bg-green-100 text-green-800',
  'Shipped': 'bg-blue-100 text-blue-800',
  'Manufacturing': 'bg-amber-100 text-amber-800',
  'Cancelled': 'bg-red-100 text-red-800',
};

export default function MyOrders() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl text-[color:var(--fern-900)]">My orders</h1>
          <p className="text-sm text-[color:var(--muted)] mt-1">Track, download invoices, request returns.</p>
        </div>
        <div className="flex gap-2">
          <select className="px-3 py-2 border border-neutral-200 rounded-md text-sm bg-white">
            <option>All status</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="bg-white rounded-xl border border-neutral-200 p-5">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-neutral-100">
              <div>
                <div className="text-xs text-[color:var(--muted)]">Order #{o.id} · placed {o.date}</div>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className={`text-[11px] uppercase tracking-widest px-2 py-0.5 rounded ${statusColor[o.status]}`}>{o.status}</span>
                  <span className="text-xs text-[color:var(--muted)]">ETD: {o.etd}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-xl">{o.total}</div>
                <div className="text-xs text-[color:var(--muted)]">{o.items.length} item{o.items.length>1?'s':''}</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              {o.items.map((item,i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-md overflow-hidden bg-[color:var(--sand-50)]">
                    <FurnitureImg type={item.type} bg="#efe6d4" />
                  </div>
                  <div className="text-sm font-medium">{item.name}</div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button className="text-xs px-3 py-1.5 border border-[color:var(--fern-800)] text-[color:var(--fern-800)] rounded-md flex items-center gap-1.5">
                <Icon name="truck" className="w-3 h-3" /> Track order
              </button>
              <button className="text-xs px-3 py-1.5 border border-neutral-200 rounded-md">Download invoice</button>
              {o.status==='Delivered' && <button className="text-xs px-3 py-1.5 border border-neutral-200 rounded-md">Return / exchange</button>}
              <Link to={`/shop`} className="text-xs px-3 py-1.5 border border-neutral-200 rounded-md ml-auto">Reorder</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
