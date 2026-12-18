import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import Icon from '../../components/Icon.jsx';

const reviews = [
  { c:'Ananya Mehra', p:'Astor 3-seater Sofa', r:5, t:'Build quality is next level. Fabric still looks new after 8 months.', s:'Published', d:'2 days ago' },
  { c:'Rohit Sharma', p:'Modular Wardrobe',    r:4, t:'Great wardrobe, but installation was delayed by a week.',             s:'Published', d:'4 days ago' },
  { c:'Devika Iyer',  p:'Kyoto Platform Bed',  r:5, t:'Solid wood, no squeaks. Love it.',                                     s:'Pending',   d:'1 hr ago' },
  { c:'Kabir Khan',   p:'Hugo Lounge Chair',   r:3, t:'Comfortable but the colour was slightly different from the website.', s:'Pending',   d:'3 hr ago' },
];

export default function AdminReviews() {
  return (
    <>
      <AdminPageHead
        title="Reviews & feedback"
        sub="Moderate, respond, feature top reviews."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total reviews"   value="2,842" delta="+128 this month" icon="star"/>
        <StatCard label="Avg rating"      value="4.6/5" icon="star"/>
        <StatCard label="Pending"         value="12"    icon="chat"/>
        <StatCard label="Reported"        value="2"     trend="down" icon="shield"/>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="divide-y divide-neutral-100">
          {reviews.map((r,i)=>(
            <div key={i} className="p-5">
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-full bg-[color:var(--fern-800)] text-white flex items-center justify-center text-xs font-medium">{r.c[0]}</div>
                    <span className="font-medium text-sm">{r.c}</span>
                    <StatusBadge status={r.s}/>
                    <span className="text-xs text-[color:var(--muted)]">{r.d}</span>
                  </div>
                  <div className="text-xs text-[color:var(--muted)] ml-10">For: {r.p}</div>
                </div>
                <div className="flex items-center gap-0.5">
                  {[1,2,3,4,5].map(s=>(
                    <Icon key={s} name="star" className={`w-4 h-4 ${s<=r.r?'text-[color:var(--gold)]':'text-neutral-200'}`} stroke="none"/>
                  ))}
                </div>
              </div>
              <p className="text-sm mt-3 text-[color:var(--ink)]">"{r.t}"</p>
              <div className="mt-3 flex gap-2">
                {r.s==='Pending' && <>
                  <button className="text-xs px-3 py-1.5 bg-[color:var(--fern-800)] text-white rounded-md">Approve</button>
                  <button className="text-xs px-3 py-1.5 border border-neutral-200 rounded-md">Reject</button>
                </>}
                <button className="text-xs px-3 py-1.5 border border-neutral-200 rounded-md">Reply</button>
                <button className="text-xs px-3 py-1.5 border border-neutral-200 rounded-md">Feature</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
