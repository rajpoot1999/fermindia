import { useState } from 'react';
import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import FurnitureImg from '../../components/FurnitureImg.jsx';
import Icon from '../../components/Icon.jsx';
import { PRODUCTS } from '../../data/content.js';

const allProducts = [
  ...PRODUCTS,
  { name:'Oak Writing Desk',      cat:'Office',    price:28999, mrp:39999, type:'table', tag:'' },
  { name:'Palm Fiber Ottoman',    cat:'Decor',     price:8999,  mrp:12999, type:'chair', tag:'' },
  { name:'Nova Bookshelf',        cat:'Storage',   price:18999, mrp:24999, type:'cabinet', tag:'' },
  { name:'Teak Dining — 8 seat',  cat:'Dining',    price:84999, mrp:109999,type:'table', tag:'' },
].map((p, i) => ({
  ...p,
  stock: [12,0,42,8,3,68,15,22,0,38,7,25,54][i] ?? 10,
  status: [12,0,42,8,3,68,15,22,0,38,7,25,54][i] === 0 ? 'Out of stock' : [12,0,42,8,3,68,15,22,0,38,7,25,54][i] < 10 ? 'Low stock' : 'In stock',
  published: i % 7 !== 3,
  sku: `FRN-${p.type.slice(0,3).toUpperCase()}-${String(1000+i)}`,
}));

export default function AdminProducts() {
  const [selected, setSelected] = useState(new Set());
  const [filter, setFilter] = useState('All');
  const filters = ['All','In stock','Low stock','Out of stock','Drafts'];

  const toggle = (name) => {
    const s = new Set(selected);
    s.has(name) ? s.delete(name) : s.add(name);
    setSelected(s);
  };
  const toggleAll = () => setSelected(selected.size === allProducts.length ? new Set() : new Set(allProducts.map(p => p.name)));

  return (
    <>
      <AdminPageHead
        title="Products"
        sub="Manage your furniture catalog — add, edit, archive products."
        actions={
          <>
            <button className="px-4 py-2 border border-neutral-200 rounded-md text-sm flex items-center gap-2 bg-white">
              <Icon name="arrowDown" className="w-4 h-4" /> Export CSV
            </button>
            <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="plus" className="w-4 h-4" /> Add product
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total products" value="2,436" icon="bag"/>
        <StatCard label="In stock"       value="2,112" icon="layers"/>
        <StatCard label="Low stock"      value="187"   delta="action needed" trend="down" icon="layers"/>
        <StatCard label="Out of stock"   value="23"    trend="down" icon="layers"/>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="p-4 flex items-center justify-between gap-3 flex-wrap border-b border-neutral-100">
          <div className="flex gap-2">
            {filters.map(f=>(
              <button key={f} onClick={()=>setFilter(f)} className={`px-3 py-1.5 text-xs rounded-full ${filter===f?'bg-[color:var(--fern-800)] text-white':'bg-neutral-100'}`}>{f}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Icon name="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]" />
              <input placeholder="Search products…" className="pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-200 rounded-md text-sm w-56"/>
            </div>
            <select className="px-3 py-2 border border-neutral-200 rounded-md text-sm bg-white">
              <option>All categories</option><option>Sofas</option><option>Beds</option><option>Dining</option>
            </select>
          </div>
        </div>

        {selected.size > 0 && (
          <div className="px-5 py-2.5 bg-[color:var(--fern-50)] border-b border-[color:var(--fern-100)] flex items-center gap-3 text-sm">
            <span className="font-medium">{selected.size} selected</span>
            <button className="text-[color:var(--fern-800)] hover:underline">Publish</button>
            <button className="text-[color:var(--fern-800)] hover:underline">Archive</button>
            <button className="text-[color:var(--fern-800)] hover:underline">Edit price</button>
            <button className="text-red-600 hover:underline ml-auto">Delete</button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[800px]">
            <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
              <tr>
                <th className="px-4 py-3"><input type="checkbox" checked={selected.size===allProducts.length} onChange={toggleAll} className="accent-[color:var(--fern-800)]"/></th>
                <th className="px-4 py-3 text-left font-medium">Product</th>
                <th className="px-4 py-3 text-left font-medium">SKU</th>
                <th className="px-4 py-3 text-left font-medium">Category</th>
                <th className="px-4 py-3 text-left font-medium">Price</th>
                <th className="px-4 py-3 text-left font-medium">Stock</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-left font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {allProducts.map((p, i) => (
                <tr key={p.name} className="hover:bg-neutral-50">
                  <td className="px-4 py-3"><input type="checkbox" checked={selected.has(p.name)} onChange={()=>toggle(p.name)} className="accent-[color:var(--fern-800)]"/></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded overflow-hidden bg-[color:var(--sand-50)] flex-shrink-0">
                        <FurnitureImg type={p.type} bg="#efe6d4"/>
                      </div>
                      <div>
                        <div className="font-medium">{p.name}</div>
                        {p.tag && <div className="text-[10px] uppercase tracking-widest text-[color:var(--gold)]">{p.tag}</div>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[color:var(--muted)] font-mono text-xs">{p.sku}</td>
                  <td className="px-4 py-3">{p.cat}</td>
                  <td className="px-4 py-3 font-medium">₹{p.price.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3">
                    <span className={p.stock===0?'text-red-600':p.stock<10?'text-amber-700':''}>{p.stock} units</span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={p.status}/></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 hover:bg-neutral-100 rounded"><Icon name="search" className="w-3.5 h-3.5"/></button>
                      <button className="p-1.5 hover:bg-neutral-100 rounded"><Icon name="ruler" className="w-3.5 h-3.5"/></button>
                      <button className="p-1.5 hover:bg-neutral-100 rounded text-red-600"><Icon name="close" className="w-3.5 h-3.5"/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 flex items-center justify-between text-sm border-t border-neutral-100">
          <div className="text-[color:var(--muted)]">Showing 1-12 of 2,436 products</div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 border border-neutral-200 rounded hover:bg-neutral-50">Prev</button>
            {[1,2,3,4,'…',203].map((p,i)=>(
              <button key={i} className={`px-3 py-1.5 rounded ${p===1?'bg-[color:var(--fern-800)] text-white':'border border-neutral-200 hover:bg-neutral-50'}`}>{p}</button>
            ))}
            <button className="px-3 py-1.5 border border-neutral-200 rounded hover:bg-neutral-50">Next</button>
          </div>
        </div>
      </div>
    </>
  );
}
