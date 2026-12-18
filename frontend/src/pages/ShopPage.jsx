import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Shop from '../components/Shop.jsx';
import Icon from '../components/Icon.jsx';

export default function ShopPage() {
  const [sp] = useSearchParams();
  const initialCat = sp.get('category') || 'All';
  const [cat, setCat] = useState(initialCat);
  const [price, setPrice] = useState(200000);
  const cats = ['All','Sofas','Beds','Chairs','Dining','Wardrobes','Storage','Recliners','Decor'];

  return (
    <>
      <PageHero
        eyebrow="Furniture Shop"
        title="Built-to-last furniture, in-house manufactured."
        sub="2,400+ products across 14 categories. Customise materials, finishes and dimensions — delivered and installed in your home."
        crumbs={[{ label: 'Shop' }]}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid lg:grid-cols-[260px_1fr] gap-8">
        <aside>
          <div className="bg-white border border-neutral-200 rounded-xl p-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between mb-4">
              <div className="font-display text-lg text-[color:var(--fern-900)]">Filters</div>
              <button className="text-xs text-[color:var(--muted)]">Clear</button>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-[color:var(--muted)] mb-2">Category</div>
              <div className="space-y-1">
                {cats.map((c) => (
                  <button key={c} onClick={() => setCat(c)} className={`w-full text-left px-3 py-2 rounded-md text-sm ${cat === c ? 'bg-[color:var(--fern-800)] text-white' : 'hover:bg-[color:var(--sand-50)]'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <div className="text-xs uppercase tracking-widest text-[color:var(--muted)] mb-2">Price up to ₹{price.toLocaleString('en-IN')}</div>
              <input type="range" min="5000" max="500000" step="1000" value={price} onChange={(e) => setPrice(+e.target.value)} className="w-full accent-[color:var(--fern-800)]" />
            </div>
            <div className="mt-6">
              <div className="text-xs uppercase tracking-widest text-[color:var(--muted)] mb-2">Material</div>
              {['Solid wood','Engineered wood','Metal','Fabric','Leather'].map((m) => (
                <label key={m} className="flex items-center gap-2 text-sm py-1.5">
                  <input type="checkbox" className="accent-[color:var(--fern-800)]" /> {m}
                </label>
              ))}
            </div>
            <div className="mt-6">
              <div className="text-xs uppercase tracking-widest text-[color:var(--muted)] mb-2">Availability</div>
              <label className="flex items-center gap-2 text-sm py-1.5"><input type="checkbox" className="accent-[color:var(--fern-800)]" /> In stock</label>
              <label className="flex items-center gap-2 text-sm py-1.5"><input type="checkbox" className="accent-[color:var(--fern-800)]" /> Customisable</label>
            </div>
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between mb-5">
            <div className="text-sm text-[color:var(--muted)]">Showing <span className="text-[color:var(--ink)] font-medium">8 of 2,436</span> results {cat !== 'All' && <>in <span className="text-[color:var(--ink)]">{cat}</span></>}</div>
            <div className="flex items-center gap-3">
              <select className="px-3 py-2 border border-neutral-200 rounded-md text-sm">
                <option>Sort: Recommended</option><option>Price: Low to High</option><option>Price: High to Low</option><option>Newest</option>
              </select>
              <button className="p-2 border border-neutral-200 rounded-md"><Icon name="layers" className="w-4 h-4" /></button>
            </div>
          </div>
          <Shop />
        </div>
      </div>
    </>
  );
}
