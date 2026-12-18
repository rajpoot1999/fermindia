import { useState } from 'react';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

export default function Booking({ withHeader = true }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    service: 'Full Home Interior',
    mode: 'Online',
    date: '',
    time: '11:00 AM',
    name: '',
    phone: '',
    city: 'Bangalore',
  });
  const [done, setDone] = useState(false);
  const times = ['10:00 AM', '11:00 AM', '12:00 PM', '3:00 PM', '4:30 PM', '6:00 PM'];
  const services = ['Full Home Interior', 'Modular Kitchen', 'Bedroom', 'Bath / Civil', 'Just furniture', 'Custom project'];
  const cities = ['Bangalore', 'Mumbai', 'Delhi NCR', 'Pune', 'Chennai', 'Hyderabad', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Kochi', 'Chandigarh', 'Indore'];

  return (
    <section id="book" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-2">
          {withHeader && <SectionHead eyebrow="Book a Free Consultation" title="A 45-minute chat. Zero pressure." />}
          <p className={`${withHeader ? 'mt-6' : ''} text-[color:var(--muted)]`}>Walk us through your home. We'll share a design direction, rough budget, and timeline — no payment needed.</p>
          <ul className="mt-6 space-y-3 text-sm">
            {['Online or in-studio', 'Meet a principal designer', 'Indicative budget & timeline', 'No obligation — zero cost'].map((x) => (
              <li key={x} className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-[color:var(--fern-700)]" />
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-6">
            <div>
              <div className="font-display text-3xl text-[color:var(--fern-900)]">48 hrs</div>
              <div className="text-xs text-[color:var(--muted)]">avg response</div>
            </div>
            <div>
              <div className="font-display text-3xl text-[color:var(--fern-900)]">4.8★</div>
              <div className="text-xs text-[color:var(--muted)]">consultation rating</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          {done ? (
            <div className="bg-[color:var(--fern-50)] border border-[color:var(--fern-100)] rounded-2xl p-10 text-center">
              <div className="w-14 h-14 rounded-full bg-[color:var(--fern-800)] mx-auto flex items-center justify-center text-white">
                <Icon name="check" className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl mt-5">Booking confirmed, {data.name.split(' ')[0] || 'friend'}!</h3>
              <p className="text-sm text-[color:var(--muted)] mt-2">
                We'll call you on {data.phone || 'your number'} to confirm {data.date || 'your date'} at {data.time}.
              </p>
              <button onClick={() => { setDone(false); setStep(1); }} className="mt-6 text-sm text-[color:var(--fern-800)] font-medium">
                Book another
              </button>
            </div>
          ) : (
            <div className="bg-[color:var(--sand-50)] rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-2 mb-6">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${step >= n ? 'bg-[color:var(--fern-800)] text-white' : 'bg-white text-[color:var(--muted)] border border-neutral-200'}`}>
                      {n}
                    </div>
                    {n < 3 && <div className={`w-10 h-px ${step > n ? 'bg-[color:var(--fern-800)]' : 'bg-neutral-200'}`} />}
                  </div>
                ))}
                <div className="text-xs text-[color:var(--muted)] ml-3">Step {step} of 3</div>
              </div>

              {step === 1 && (
                <div>
                  <label className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Which service?</label>
                  <div className="grid sm:grid-cols-2 gap-2 mt-3">
                    {services.map((s) => (
                      <button key={s} onClick={() => setData({ ...data, service: s })} className={`text-left p-3 rounded-md border text-sm ${data.service === s ? 'border-[color:var(--fern-800)] bg-white' : 'border-neutral-200 bg-white/60 hover:bg-white'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                  <label className="text-xs uppercase tracking-widest text-[color:var(--muted)] mt-6 block">Mode</label>
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    {['Online', 'In-studio'].map((m) => (
                      <button key={m} onClick={() => setData({ ...data, mode: m })} className={`p-3 rounded-md border text-sm ${data.mode === m ? 'border-[color:var(--fern-800)] bg-white' : 'border-neutral-200 bg-white/60'}`}>
                        {m}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setStep(2)} className="btn-primary mt-7 px-5 py-3 rounded-md text-sm flex items-center gap-2">
                    Continue <Icon name="arrow" className="w-4 h-4" />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div>
                  <label className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Pick a date</label>
                  <input type="date" value={data.date} onChange={(e) => setData({ ...data, date: e.target.value })} className="mt-3 w-full px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm" />
                  <label className="text-xs uppercase tracking-widest text-[color:var(--muted)] mt-5 block">Preferred time</label>
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    {times.map((t) => (
                      <button key={t} onClick={() => setData({ ...data, time: t })} className={`p-2.5 rounded-md border text-xs ${data.time === t ? 'bg-[color:var(--fern-800)] text-white border-[color:var(--fern-800)]' : 'bg-white border-neutral-200'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="mt-7 flex gap-3">
                    <button onClick={() => setStep(1)} className="px-4 py-3 rounded-md text-sm border border-neutral-200">Back</button>
                    <button onClick={() => setStep(3)} className="btn-primary px-5 py-3 rounded-md text-sm flex items-center gap-2">
                      Continue <Icon name="arrow" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input placeholder="Full name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} className="px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm" />
                    <input placeholder="Mobile number" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} className="px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm" />
                    <select value={data.city} onChange={(e) => setData({ ...data, city: e.target.value })} className="px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm sm:col-span-2">
                      {cities.map((c) => <option key={c}>{c}</option>)}
                    </select>
                    <textarea placeholder="Anything we should know? (optional)" className="px-3 py-2.5 border border-neutral-200 rounded-md bg-white text-sm sm:col-span-2 min-h-[80px]" />
                  </div>
                  <div className="mt-6 bg-white p-4 rounded-md text-xs text-[color:var(--muted)]">
                    <div className="font-medium text-[color:var(--ink)] mb-1">Your consultation</div>
                    {data.service} · {data.mode} · {data.date || 'date TBD'} · {data.time} · {data.city}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <button onClick={() => setStep(2)} className="px-4 py-3 rounded-md text-sm border border-neutral-200">Back</button>
                    <button onClick={() => setDone(true)} className="btn-primary px-5 py-3 rounded-md text-sm flex items-center gap-2">
                      Confirm booking <Icon name="check" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
