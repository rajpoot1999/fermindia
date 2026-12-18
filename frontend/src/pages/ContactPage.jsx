import { useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to us."
        sub="Visit a studio, call the team, or drop us a note. We reply within 24 hours."
        crumbs={[{ label: 'Contact' }]}
      />

      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl text-[color:var(--fern-900)]">Get in touch</h2>
            <div className="mt-6 space-y-4 text-sm">
              {[
                {i:'phone',t:'Call',v:'+91 80 4567 8900',sub:'Mon–Sat · 10am to 7pm'},
                {i:'mail', t:'Email',v:'hello@fernindia.com',sub:'Reply within 24 hours'},
                {i:'pin',  t:'Visit',v:'Experience Studio, Indiranagar, Bangalore',sub:'By appointment only'},
              ].map(x=>(
                <div key={x.t} className="flex items-start gap-4 p-4 bg-[color:var(--sand-50)] rounded-lg">
                  <div className="w-10 h-10 rounded-md bg-white flex items-center justify-center">
                    <Icon name={x.i} className="w-5 h-5 text-[color:var(--fern-800)]" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[color:var(--muted)]">{x.t}</div>
                    <div className="font-medium mt-0.5">{x.v}</div>
                    <div className="text-xs text-[color:var(--muted)] mt-0.5">{x.sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <h3 className="font-display text-xl text-[color:var(--fern-900)]">Our 12 studios</h3>
              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                {['Bangalore','Mumbai','Delhi NCR','Pune','Chennai','Hyderabad','Kolkata','Ahmedabad','Jaipur','Kochi','Chandigarh','Indore'].map(c=>(
                  <div key={c} className="flex items-center gap-2 text-[color:var(--muted)]">
                    <Icon name="pin" className="w-3 h-3" /> {c}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[color:var(--sand-50)] rounded-2xl p-6 md:p-8">
            {sent ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 rounded-full bg-[color:var(--fern-800)] mx-auto flex items-center justify-center text-white">
                  <Icon name="check" className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl mt-5">Message sent!</h3>
                <p className="text-sm text-[color:var(--muted)] mt-2">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={(e)=>{e.preventDefault();setSent(true);}} className="space-y-4">
                <h3 className="font-display text-xl text-[color:var(--fern-900)]">Send us a message</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input placeholder="Full name" className="px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm" required/>
                  <input placeholder="Mobile number" className="px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm" required/>
                </div>
                <input type="email" placeholder="Email address" className="w-full px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm" required/>
                <select className="w-full px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm">
                  <option>I'm interested in…</option>
                  <option>Interior design consultation</option>
                  <option>Furniture purchase</option>
                  <option>Modular kitchen</option>
                  <option>Partnership / vendor</option>
                  <option>Press / media</option>
                </select>
                <textarea placeholder="Your message" className="w-full px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm min-h-[120px]" required/>
                <button className="btn-primary w-full py-3 rounded-md text-sm flex items-center justify-center gap-2">
                  Send message <Icon name="arrow" className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
