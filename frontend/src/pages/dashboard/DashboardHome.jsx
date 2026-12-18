import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';

export default function DashboardHome() {
  const stats = [
    { label: 'Active orders',   v: 3, i: 'bag',   to: '/account/orders' },
    { label: 'Interior projects', v: 1, i: 'hammer', to: '/account/projects' },
    { label: 'Saved designs',   v: 12, i: 'heart', to: '/account/saved-designs' },
    { label: 'Pending payments', v: '₹45,000', i: 'rupee', to: '/account/orders' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-[color:var(--fern-800)] text-white rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute inset-0 noise opacity-20" />
        <div className="relative">
          <div className="text-xs uppercase tracking-[.3em] text-[color:var(--gold)]">Welcome back</div>
          <div className="font-display text-3xl md:text-4xl mt-2">Hello, Ananya 👋</div>
          <p className="text-white/70 mt-3 text-sm max-w-xl">
            Your Prestige Lakeside project is in design review stage. Approve the wardrobe shutter samples by Thursday to stay on schedule.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to="/account/projects" className="bg-[color:var(--gold)] hover:bg-[#9d7638] transition px-4 py-2 rounded-md text-xs font-medium flex items-center gap-2">
              View project <Icon name="arrow" className="w-3 h-3" />
            </Link>
            <Link to="/shop" className="bg-white/10 border border-white/20 px-4 py-2 rounded-md text-xs flex items-center gap-2 hover:bg-white/20">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link to={s.to} key={s.label} className="bg-white rounded-xl p-5 border border-neutral-200 hover:border-[color:var(--fern-700)] transition">
            <div className="w-10 h-10 rounded-md bg-[color:var(--fern-50)] flex items-center justify-center">
              <Icon name={s.i} className="w-5 h-5 text-[color:var(--fern-800)]" />
            </div>
            <div className="font-display text-2xl mt-4 text-[color:var(--fern-900)]">{s.v}</div>
            <div className="text-xs text-[color:var(--muted)] mt-1">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="bg-white rounded-xl border border-neutral-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-xl text-[color:var(--fern-900)]">Project timeline — Prestige Lakeside</h3>
            <span className="text-xs text-[color:var(--muted)]">Day 18 of 48</span>
          </div>
          <div className="w-full h-2 bg-neutral-100 rounded-full">
            <div className="h-full bg-[color:var(--fern-800)] rounded-full" style={{width:'37%'}}/>
          </div>
          <div className="mt-6 space-y-3">
            {[
              {t:'Enquiry submitted',s:'done'},
              {t:'Consultation scheduled',s:'done'},
              {t:'Site measurement',s:'done'},
              {t:'Initial design',s:'done'},
              {t:'Design review',s:'active'},
              {t:'Design approval',s:''},
              {t:'Quotation shared',s:''},
              {t:'Manufacturing',s:''},
            ].map((x)=>(
              <div key={x.t} className="flex items-center gap-3 text-sm">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${x.s==='done'?'bg-[color:var(--fern-700)] text-white':x.s==='active'?'border-2 border-[color:var(--fern-700)] bg-white':'bg-neutral-200'}`}>
                  {x.s==='done' && <Icon name="check" className="w-3 h-3"/>}
                </div>
                <span className={x.s==='active' ? 'font-medium' : x.s==='done'?'':'text-[color:var(--muted)]'}>{x.t}</span>
                {x.s==='active' && <span className="ml-auto text-[10px] uppercase tracking-widest text-[color:var(--gold)]">In progress</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-neutral-200 p-5">
            <h4 className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Upcoming</h4>
            <div className="mt-3">
              <div className="text-sm font-medium">Design review call</div>
              <div className="text-xs text-[color:var(--muted)] mt-0.5">Thu, 11 Dec · 4:30 PM</div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-neutral-200 p-5">
            <h4 className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Pending action</h4>
            <div className="mt-3 text-sm">Approve 3 wardrobe shutter samples</div>
            <button className="btn-primary mt-3 px-4 py-2 rounded-md text-xs w-full">Review now</button>
          </div>
        </div>
      </div>
    </div>
  );
}
