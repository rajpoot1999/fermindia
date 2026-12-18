import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import FurnitureImg from '../components/FurnitureImg.jsx';
import { PRODUCTS } from '../data/content.js';

export default function CartPage() {
  const [items, setItems] = useState([
    { ...PRODUCTS[0], qty: 1 },
    { ...PRODUCTS[3], qty: 2 },
  ]);
  const [coupon, setCoupon] = useState('');

  const updateQty = (name, d) => setItems(items.map(i => i.name === name ? {...i, qty: Math.max(1, i.qty+d)} : i));
  const remove = (name) => setItems(items.filter(i => i.name !== name));
  const subtotal = items.reduce((s,i) => s + i.price * i.qty, 0);
  const delivery = subtotal > 50000 ? 0 : 1500;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + delivery + tax;

  return (
    <>
      <PageHero
        eyebrow="Cart"
        title="Your cart"
        sub={`${items.length} item${items.length !== 1 ? 's' : ''} · delivered and installed free across 12 cities`}
        crumbs={[{ label: 'Cart' }]}
      />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-[1fr_380px] gap-10">
          <div className="space-y-4">
            {items.length === 0 ? (
              <div className="bg-[color:var(--sand-50)] rounded-xl p-16 text-center">
                <Icon name="bag" className="w-10 h-10 mx-auto text-[color:var(--muted)]" />
                <div className="font-display text-xl mt-4">Your cart is empty</div>
                <Link to="/shop" className="btn-primary mt-6 inline-flex px-5 py-3 rounded-md text-sm">Browse furniture</Link>
              </div>
            ) : items.map(item => (
              <div key={item.name} className="flex gap-4 p-4 bg-[color:var(--sand-50)] rounded-xl">
                <div className="w-28 h-28 rounded-lg overflow-hidden bg-white flex-shrink-0">
                  <FurnitureImg type={item.type} bg="#efe6d4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs uppercase tracking-widest text-[color:var(--muted)]">{item.cat}</div>
                  <div className="font-medium truncate">{item.name}</div>
                  <div className="text-xs text-[color:var(--muted)] mt-1">Color: Forest Green · Size: 3-seater</div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-neutral-300 rounded-md bg-white">
                      <button onClick={() => updateQty(item.name,-1)} className="px-3 py-1.5"><Icon name="minus" className="w-3 h-3" /></button>
                      <span className="px-4 text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.name,1)} className="px-3 py-1.5"><Icon name="plus" className="w-3 h-3" /></button>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">₹{(item.price*item.qty).toLocaleString('en-IN')}</div>
                      <button onClick={() => remove(item.name)} className="text-xs text-[color:var(--muted)] hover:text-red-600 mt-1">Remove</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {items.length > 0 && (
            <aside>
              <div className="bg-[color:var(--sand-50)] rounded-2xl p-6 lg:sticky lg:top-24">
                <h3 className="font-display text-xl text-[color:var(--fern-900)]">Order summary</h3>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-[color:var(--muted)]">Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
                  <div className="flex justify-between"><span className="text-[color:var(--muted)]">Delivery</span><span className={delivery === 0 ? 'text-[color:var(--fern-700)]' : ''}>{delivery === 0 ? 'FREE' : `₹${delivery}`}</span></div>
                  <div className="flex justify-between"><span className="text-[color:var(--muted)]">GST (18%)</span><span>₹{tax.toLocaleString('en-IN')}</span></div>
                </div>
                <div className="mt-5 pt-4 border-t border-neutral-300 flex justify-between items-baseline">
                  <span className="font-display text-lg">Total</span>
                  <span className="font-display text-2xl text-[color:var(--fern-900)]">₹{total.toLocaleString('en-IN')}</span>
                </div>

                <div className="mt-5 flex gap-2">
                  <input value={coupon} onChange={(e)=>setCoupon(e.target.value)} placeholder="Coupon code" className="flex-1 px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm"/>
                  <button className="px-4 bg-white border border-neutral-200 rounded-md text-sm font-medium">Apply</button>
                </div>

                <Link to="/checkout" className="btn-primary mt-5 py-3.5 rounded-md text-sm w-full flex items-center justify-center gap-2">
                  Proceed to checkout <Icon name="arrow" className="w-4 h-4" />
                </Link>
                <Link to="/shop" className="mt-3 block text-center text-sm text-[color:var(--fern-800)] font-medium">
                  ← Continue shopping
                </Link>
              </div>
            </aside>
          )}
        </div>
      </section>
    </>
  );
}
