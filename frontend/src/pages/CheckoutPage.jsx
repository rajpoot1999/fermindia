import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [pay, setPay] = useState('card');
  const navigate = useNavigate();

  return (
    <>
      <PageHero
        eyebrow="Checkout"
        title="Almost there."
        sub="Secure checkout · Free delivery & installation · 10 yr warranty"
        crumbs={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]}
      />

      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid lg:grid-cols-[1fr_380px] gap-10">
          <div>
            <div className="flex items-center gap-2 mb-8">
              {['Address','Delivery','Payment'].map((label,i) => (
                <div key={label} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${step >= i+1 ? 'bg-[color:var(--fern-800)] text-white' : 'bg-neutral-100 text-[color:var(--muted)]'}`}>{i+1}</div>
                  <span className={`text-sm ${step === i+1 ? 'font-medium' : 'text-[color:var(--muted)]'}`}>{label}</span>
                  {i < 2 && <div className={`w-10 h-px ${step > i+1 ? 'bg-[color:var(--fern-800)]' : 'bg-neutral-200'}`} />}
                </div>
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-display text-xl text-[color:var(--fern-900)]">Shipping address</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input placeholder="Full name" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/>
                  <input placeholder="Mobile number" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/>
                  <input placeholder="Pincode" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/>
                  <select className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm">
                    <option>Karnataka</option><option>Maharashtra</option><option>Delhi</option>
                  </select>
                  <input placeholder="House / flat no." className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/>
                  <input placeholder="Street, area" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/>
                  <input placeholder="City" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm sm:col-span-2"/>
                  <textarea placeholder="Landmark / delivery notes (optional)" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm sm:col-span-2 min-h-[70px]"/>
                </div>
                <button onClick={()=>setStep(2)} className="btn-primary px-6 py-3 rounded-md text-sm flex items-center gap-2">Continue <Icon name="arrow" className="w-4 h-4" /></button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-display text-xl text-[color:var(--fern-900)]">Delivery & installation</h3>
                {['Standard — Free · 7-10 days · Assembly included','Express — ₹999 · 3-4 days','White glove — ₹2,499 · Scheduled slot + unboxing'].map(x => (
                  <label key={x} className="flex gap-3 items-start p-4 border border-neutral-200 rounded-lg cursor-pointer hover:border-[color:var(--fern-700)]">
                    <input type="radio" name="d" className="mt-0.5 accent-[color:var(--fern-800)]" defaultChecked={x.startsWith('Standard')}/>
                    <div className="text-sm">{x}</div>
                  </label>
                ))}
                <div className="flex gap-3 pt-2">
                  <button onClick={()=>setStep(1)} className="px-4 py-3 border border-neutral-200 rounded-md text-sm">Back</button>
                  <button onClick={()=>setStep(3)} className="btn-primary px-6 py-3 rounded-md text-sm flex items-center gap-2">Continue <Icon name="arrow" className="w-4 h-4" /></button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="font-display text-xl text-[color:var(--fern-900)]">Payment method</h3>
                {[
                  {k:'card',n:'Credit / Debit Card'},
                  {k:'upi',n:'UPI (GPay / PhonePe / Paytm)'},
                  {k:'emi',n:'EMI — no cost, 3/6/9/12 months'},
                  {k:'netbank',n:'Net Banking'},
                  {k:'cod',n:'Cash on Delivery'},
                ].map(o=>(
                  <label key={o.k} className={`flex gap-3 items-start p-4 border rounded-lg cursor-pointer ${pay===o.k?'border-[color:var(--fern-800)] bg-[color:var(--fern-50)]':'border-neutral-200 hover:border-[color:var(--fern-700)]'}`}>
                    <input type="radio" name="p" checked={pay===o.k} onChange={()=>setPay(o.k)} className="mt-0.5 accent-[color:var(--fern-800)]"/>
                    <div className="text-sm">{o.n}</div>
                  </label>
                ))}
                {pay === 'card' && (
                  <div className="p-4 bg-[color:var(--sand-50)] rounded-lg grid sm:grid-cols-2 gap-3">
                    <input placeholder="Card number" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm sm:col-span-2 bg-white"/>
                    <input placeholder="MM/YY" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm bg-white"/>
                    <input placeholder="CVV" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm bg-white"/>
                  </div>
                )}
                <div className="flex gap-3 pt-2">
                  <button onClick={()=>setStep(2)} className="px-4 py-3 border border-neutral-200 rounded-md text-sm">Back</button>
                  <button onClick={()=>navigate('/account/orders')} className="btn-primary px-6 py-3 rounded-md text-sm flex items-center gap-2">
                    <Icon name="shield" className="w-4 h-4" /> Place order · ₹1,80,476
                  </button>
                </div>
              </div>
            )}
          </div>

          <aside>
            <div className="bg-[color:var(--sand-50)] rounded-2xl p-6 lg:sticky lg:top-24">
              <h3 className="font-display text-lg text-[color:var(--fern-900)]">Order summary</h3>
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-[color:var(--muted)]">Subtotal</span><span>₹1,52,997</span></div>
                <div className="flex justify-between"><span className="text-[color:var(--muted)]">Delivery</span><span className="text-[color:var(--fern-700)]">FREE</span></div>
                <div className="flex justify-between"><span className="text-[color:var(--muted)]">GST (18%)</span><span>₹27,479</span></div>
              </div>
              <div className="mt-4 pt-4 border-t border-neutral-300 flex justify-between items-baseline">
                <span className="font-display text-base">Total</span>
                <span className="font-display text-xl">₹1,80,476</span>
              </div>
              <div className="mt-6 space-y-2 text-xs text-[color:var(--muted)]">
                <div className="flex items-center gap-2"><Icon name="shield" className="w-3 h-3 text-[color:var(--fern-700)]" /> Secure 256-bit SSL checkout</div>
                <div className="flex items-center gap-2"><Icon name="truck" className="w-3 h-3 text-[color:var(--fern-700)]" /> Free delivery across 12 cities</div>
                <div className="flex items-center gap-2"><Icon name="check" className="w-3 h-3 text-[color:var(--fern-700)]" /> 7-day easy returns</div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
