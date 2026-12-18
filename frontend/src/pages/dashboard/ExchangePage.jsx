import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import FurnitureImg from '../../components/FurnitureImg.jsx';

const eligible = [
  { name:'Hugo Lounge Chair',     type:'chair',    purchased:'Nov 2022', orig:18999, estValue:8500, eligible:true },
  { name:'Ember Coffee Table',    type:'table',    purchased:'Feb 2023', orig:14999, estValue:6200, eligible:true },
  { name:'Astor 3-seater Sofa',   type:'sofa',     purchased:'Jun 2024', orig:64999, estValue:38000,eligible:true },
  { name:'Luna Storage Cabinet',  type:'cabinet',  purchased:'Mar 2023', orig:32999, estValue:0,    eligible:false, reason:'Outside exchange window' },
];

const requests = [
  { id:'EXC-1042', item:'Nest Side Table ×2', status:'Inspection scheduled', value:'₹8,400 est.', date:'Pickup Thu, 11 Dec' },
  { id:'EXC-1038', item:'Juno Bookshelf',     status:'Credited', value:'₹12,000 credit', date:'Credit issued 28 Nov' },
];

export default function ExchangePage() {
  const [tab, setTab] = useState('eligible');

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl text-[color:var(--fern-900)]">Upgrade & exchange</h1>
          <p className="text-sm text-[color:var(--muted)] mt-1">Trade in Fern pieces you've outgrown. Credit against your next purchase.</p>
        </div>
        <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
          <Icon name="plus" className="w-4 h-4"/> New request
        </button>
      </div>

      <div className="flex gap-2 mb-6 border-b border-neutral-200">
        {[['eligible','Eligible pieces'],['requests','My requests (2)'],['policy','Policy']].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} className={`px-4 py-3 text-sm border-b-2 -mb-px ${tab===k?'border-[color:var(--fern-800)] text-[color:var(--fern-800)] font-medium':'border-transparent text-[color:var(--muted)]'}`}>
            {l}
          </button>
        ))}
      </div>

      {tab==='eligible' && (
        <div className="grid sm:grid-cols-2 gap-4">
          {eligible.map((item,i)=>(
            <div key={i} className="bg-white rounded-xl border border-neutral-200 p-5">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-[color:var(--sand-50)] flex-shrink-0"><FurnitureImg type={item.type} bg="#efe6d4"/></div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-xs text-[color:var(--muted)] mt-1">Purchased {item.purchased} · ₹{item.orig.toLocaleString('en-IN')}</div>
                  {item.eligible ? (
                    <div className="mt-3">
                      <div className="text-[11px] uppercase tracking-widest text-[color:var(--muted)]">Est. exchange value</div>
                      <div className="font-display text-2xl text-[color:var(--fern-800)]">₹{item.estValue.toLocaleString('en-IN')}</div>
                    </div>
                  ) : (
                    <div className="mt-3 text-xs text-[color:var(--rust)]">Not eligible — {item.reason}</div>
                  )}
                </div>
              </div>
              {item.eligible && (
                <div className="mt-4 pt-4 border-t border-neutral-100 flex gap-2">
                  <button className="flex-1 text-xs py-2 bg-[color:var(--fern-800)] text-white rounded-md">Request exchange</button>
                  <button className="text-xs py-2 px-3 border border-neutral-200 rounded-md">Upload photos</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab==='requests' && (
        <div className="space-y-4">
          {requests.map(r=>(
            <div key={r.id} className="bg-white rounded-xl border border-neutral-200 p-5 flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="font-mono text-xs text-[color:var(--muted)]">{r.id}</div>
                <div className="font-medium mt-1">{r.item}</div>
                <div className="text-xs text-[color:var(--muted)] mt-1">{r.date}</div>
              </div>
              <div className="text-right">
                <div className="text-[11px] uppercase tracking-widest bg-[color:var(--fern-50)] text-[color:var(--fern-800)] px-2 py-0.5 rounded inline-block">{r.status}</div>
                <div className="font-display text-xl mt-2">{r.value}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab==='policy' && (
        <div className="bg-white rounded-xl border border-neutral-200 p-6 max-w-3xl space-y-4 text-sm leading-[1.7]">
          <h3 className="font-display text-xl">Exchange policy at a glance</h3>
          <p className="text-[color:var(--muted)]">We accept trade-ins on Fern pieces purchased in the last 5 years, in working condition.</p>
          <ul className="space-y-2 text-[color:var(--ink)]">
            <li>· Exchange value = original price × condition factor × age depreciation</li>
            <li>· Minimum new purchase: 2× the exchange credit value</li>
            <li>· Inspection on pickup (free in all 12 cities)</li>
            <li>· Credit valid for 90 days against any Fern purchase</li>
            <li>· Upholstery and commercial-use pieces assessed case-by-case</li>
          </ul>
          <Link to="/contact" className="link-line inline-block mt-2">Questions? Talk to care →</Link>
        </div>
      )}
    </div>
  );
}
