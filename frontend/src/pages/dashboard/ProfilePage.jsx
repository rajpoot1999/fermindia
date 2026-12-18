import { useState } from 'react';
import Icon from '../../components/Icon.jsx';

export default function ProfilePage() {
  const [tab, setTab] = useState('profile');
  const tabs = [
    { k:'profile',   l:'Personal info' },
    { k:'addresses', l:'Addresses' },
    { k:'notifications', l:'Notifications' },
    { k:'security',  l:'Security' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl text-[color:var(--fern-900)]">Profile settings</h1>
        <p className="text-sm text-[color:var(--muted)] mt-1">Manage your personal info, delivery addresses, and preferences.</p>
      </div>

      <div className="flex gap-2 overflow-x-auto scroll-x mb-6 border-b border-neutral-200">
        {tabs.map(t=>(
          <button key={t.k} onClick={()=>setTab(t.k)} className={`px-4 py-3 text-sm border-b-2 whitespace-nowrap -mb-px ${tab===t.k?'border-[color:var(--fern-800)] text-[color:var(--fern-800)] font-medium':'border-transparent text-[color:var(--muted)]'}`}>
            {t.l}
          </button>
        ))}
      </div>

      {tab==='profile' && (
        <div className="bg-white rounded-xl border border-neutral-200 p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-[color:var(--fern-800)] text-white flex items-center justify-center font-display text-2xl">A</div>
            <div>
              <div className="font-medium">Ananya Mehra</div>
              <button className="text-xs text-[color:var(--fern-800)] font-medium">Change photo</button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">First name</span><input defaultValue="Ananya" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/></label>
            <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Last name</span><input defaultValue="Mehra" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/></label>
            <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Email</span><input defaultValue="ananya@example.com" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/></label>
            <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Mobile</span><input defaultValue="+91 98XXXXXXXX" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/></label>
            <label className="block sm:col-span-2"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Design preferences</span>
              <select className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm">
                <option>Modern minimal</option><option>Scandinavian</option><option>Luxury classic</option><option>Industrial</option>
              </select>
            </label>
          </div>
          <button className="btn-primary mt-6 px-5 py-2.5 rounded-md text-sm">Save changes</button>
        </div>
      )}

      {tab==='addresses' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-neutral-200 p-5">
            <div className="flex justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[color:var(--gold)]">Default</span>
                <div className="font-medium mt-1">Home — Indiranagar</div>
                <div className="text-sm text-[color:var(--muted)] mt-1">302, Palm Residency, 100 Ft Rd, Indiranagar, Bangalore 560038</div>
                <div className="text-xs text-[color:var(--muted)] mt-1">+91 98XXXXXXXX</div>
              </div>
              <div className="flex gap-2">
                <button className="text-xs text-[color:var(--fern-800)] font-medium">Edit</button>
                <button className="text-xs text-red-600">Delete</button>
              </div>
            </div>
          </div>
          <button className="w-full p-5 border-2 border-dashed border-neutral-300 rounded-xl text-sm text-[color:var(--muted)] hover:border-[color:var(--fern-700)] flex items-center justify-center gap-2">
            <Icon name="plus" className="w-4 h-4" /> Add new address
          </button>
        </div>
      )}

      {tab==='notifications' && (
        <div className="bg-white rounded-xl border border-neutral-200 p-6 space-y-4">
          {['Order updates','Project milestones','Design approval requests','Payment reminders','Offers & promotions','Newsletter'].map(x=>(
            <label key={x} className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-0">
              <div>
                <div className="text-sm font-medium">{x}</div>
                <div className="text-xs text-[color:var(--muted)] mt-0.5">Email, SMS and WhatsApp</div>
              </div>
              <input type="checkbox" defaultChecked className="accent-[color:var(--fern-800)] w-5 h-5"/>
            </label>
          ))}
        </div>
      )}

      {tab==='security' && (
        <div className="bg-white rounded-xl border border-neutral-200 p-6 space-y-4">
          <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Current password</span><input type="password" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/></label>
          <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">New password</span><input type="password" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/></label>
          <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Confirm new password</span><input type="password" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/></label>
          <button className="btn-primary px-5 py-2.5 rounded-md text-sm">Update password</button>
        </div>
      )}
    </div>
  );
}
