import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import FurnitureImg from '../components/FurnitureImg.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { PRODUCTS } from '../data/content.js';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function ProductDetailPage() {
  const { productSlug } = useParams();
  const product = PRODUCTS.find((p) => toSlug(p.name) === productSlug) || PRODUCTS[0];
  const [imageIdx, setImageIdx] = useState(0);
  const [color, setColor] = useState('Forest Green');
  const [size, setSize] = useState('3-seater');
  const [qty, setQty] = useState(1);
  const [pincode, setPincode] = useState('');

  const colors = ['Forest Green','Ivory','Charcoal','Rust'];
  const sizes = ['2-seater','3-seater','L-shape'];

  return (
    <>
      <div className="bg-[color:var(--sand-50)]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 text-xs text-[color:var(--muted)] flex items-center gap-2">
          <Link to="/" className="hover:text-[color:var(--fern-800)]">Home</Link>
          <Icon name="chevRight" className="w-3 h-3" />
          <Link to="/shop" className="hover:text-[color:var(--fern-800)]">Shop</Link>
          <Icon name="chevRight" className="w-3 h-3" />
          <Link to={`/shop?category=${product.cat}`} className="hover:text-[color:var(--fern-800)]">{product.cat}</Link>
          <Icon name="chevRight" className="w-3 h-3" />
          <span className="text-[color:var(--ink)]">{product.name}</span>
        </div>
      </div>

      <section className="py-10 md:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-10">
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-[color:var(--sand-50)]">
              <FurnitureImg type={product.type} bg="#efe6d4" />
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {[0,1,2,3].map((i) => (
                <button key={i} onClick={() => setImageIdx(i)} className={`aspect-square rounded-lg overflow-hidden border-2 ${imageIdx === i ? 'border-[color:var(--fern-800)]' : 'border-transparent'}`}>
                  <FurnitureImg type={product.type} bg={['#efe6d4','#e8e2d1','#f1ead f','#f0e7d4'][i]} />
                </button>
              ))}
            </div>
          </div>

          <div>
            {product.tag && <span className="inline-block bg-[color:var(--fern-50)] text-[color:var(--fern-800)] text-[11px] uppercase tracking-widest px-2.5 py-1 rounded">{product.tag}</span>}
            <h1 className="font-display text-3xl md:text-4xl mt-3 text-[color:var(--fern-900)]">{product.name}</h1>
            <div className="mt-2 text-sm text-[color:var(--muted)]">{product.cat} · SKU: FRN-{product.type.toUpperCase()}-00{Math.floor(Math.random()*9)+1}</div>
            <div className="flex items-center gap-2 mt-2">
              <Icon name="star" className="w-4 h-4 text-[color:var(--gold)]" stroke="none" />
              <span className="text-sm font-medium">4.7</span>
              <span className="text-xs text-[color:var(--muted)]">· 284 reviews · 1,200+ bought</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-4xl text-[color:var(--fern-900)]">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="text-lg text-[color:var(--muted)] line-through">₹{product.mrp.toLocaleString('en-IN')}</span>
              <span className="text-sm text-[color:var(--fern-700)] font-medium">{Math.round((1-product.price/product.mrp)*100)}% off</span>
            </div>
            <div className="text-xs text-[color:var(--muted)] mt-1">Inclusive of GST · EMI from ₹{Math.round(product.price/12).toLocaleString('en-IN')}/mo</div>

            <div className="mt-6">
              <div className="text-xs uppercase tracking-widest text-[color:var(--muted)] mb-2">Color: <span className="text-[color:var(--ink)] normal-case">{color}</span></div>
              <div className="flex gap-2">
                {colors.map((c) => (
                  <button key={c} onClick={() => setColor(c)} className={`px-3 py-2 border rounded-md text-xs ${color === c ? 'border-[color:var(--fern-800)] bg-[color:var(--fern-50)]' : 'border-neutral-200'}`}>{c}</button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <div className="text-xs uppercase tracking-widest text-[color:var(--muted)] mb-2">Size: <span className="text-[color:var(--ink)] normal-case">{size}</span></div>
              <div className="flex gap-2">
                {sizes.map((s) => (
                  <button key={s} onClick={() => setSize(s)} className={`px-4 py-2 border rounded-md text-xs ${size === s ? 'border-[color:var(--fern-800)] bg-[color:var(--fern-50)]' : 'border-neutral-200'}`}>{s}</button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <div className="text-xs uppercase tracking-widest text-[color:var(--muted)] mb-2">Quantity</div>
              <div className="inline-flex items-center border border-neutral-200 rounded-md">
                <button onClick={() => setQty(Math.max(1, qty-1))} className="px-3 py-2"><Icon name="minus" className="w-4 h-4" /></button>
                <span className="px-5 text-sm">{qty}</span>
                <button onClick={() => setQty(qty+1)} className="px-3 py-2"><Icon name="plus" className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 bg-[color:var(--sand-50)] rounded-lg p-3">
              <Icon name="truck" className="w-4 h-4 text-[color:var(--fern-800)]" />
              <input value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="Enter pincode" className="flex-1 bg-transparent text-sm focus:outline-none" />
              <button className="text-sm text-[color:var(--fern-800)] font-medium">Check</button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="btn-primary py-3.5 rounded-md text-sm font-medium flex items-center justify-center gap-2">
                <Icon name="bag" className="w-4 h-4" /> Add to cart
              </button>
              <Link to="/checkout" className="bg-[color:var(--gold)] hover:bg-[#9d7638] transition text-white py-3.5 rounded-md text-sm font-medium flex items-center justify-center gap-2">
                Buy now <Icon name="arrow" className="w-4 h-4" />
              </Link>
            </div>

            {/* Secondary tool buttons */}
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <Link to={`/shop/${productSlug}/customise`} className="py-2.5 border border-neutral-300 rounded-md flex items-center justify-center gap-1.5 hover:border-[color:var(--fern-700)]">
                <Icon name="palette" className="w-3.5 h-3.5"/> Customise
              </Link>
              <Link to="/ar-tryon" className="py-2.5 border border-neutral-300 rounded-md flex items-center justify-center gap-1.5 hover:border-[color:var(--fern-700)]">
                <Icon name="camera" className="w-3.5 h-3.5"/> See in room
              </Link>
              <Link to="/fit-checker" className="py-2.5 border border-neutral-300 rounded-md flex items-center justify-center gap-1.5 hover:border-[color:var(--fern-700)]">
                <Icon name="ruler" className="w-3.5 h-3.5"/> Will it fit?
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[['truck','Free delivery'],['shield','10 yr warranty'],['hammer','Free install']].map(([i,l]) => (
                <div key={l} className="p-3 border border-neutral-200 rounded-lg">
                  <Icon name={i} className="w-5 h-5 mx-auto text-[color:var(--fern-800)]" />
                  <div className="text-xs mt-1.5">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[color:var(--sand-50)]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHead eyebrow="Details" title="Specifications & care" />
          <div className="mt-8 grid md:grid-cols-2 gap-10">
            <dl className="divide-y divide-neutral-200">
              {[
                ['Dimensions','210 × 95 × 85 cm'],
                ['Seat height','45 cm'],
                ['Material','Kiln-dried Sheesham frame'],
                ['Upholstery','Premium linen weave'],
                ['Cushion','High-density PU foam'],
                ['Leg finish','Walnut oak'],
                ['Warranty','10 years on frame'],
                ['Assembly','Required, included free'],
              ].map(([k,v]) => (
                <div key={k} className="flex justify-between py-3 text-sm">
                  <dt className="text-[color:var(--muted)]">{k}</dt>
                  <dd className="text-[color:var(--ink)] font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h3 className="font-display text-xl text-[color:var(--fern-900)]">Care instructions</h3>
              <ul className="mt-4 space-y-2 text-sm text-[color:var(--muted)]">
                <li>• Dust weekly with a soft cloth.</li>
                <li>• Vacuum upholstery monthly.</li>
                <li>• For spills, blot gently — never rub.</li>
                <li>• Polish wood legs every 6 months.</li>
                <li>• Keep away from direct sunlight.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
