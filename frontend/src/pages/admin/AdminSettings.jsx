import { useState } from 'react';
import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import Icon from '../../components/Icon.jsx';

export default function AdminSettings() {
  const [tab, setTab] = useState('general');
  const tabs = [
    { k:'general',       l:'General',        i:'shield' },
    { k:'brand',         l:'Brand',          i:'palette' },
    { k:'payment',       l:'Payment',        i:'rupee' },
    { k:'shipping',      l:'Shipping',       i:'truck' },
    { k:'notifications', l:'Notifications',  i:'mail' },
    { k:'integrations',  l:'Integrations',   i:'layers' },
    { k:'security',      l:'Security',       i:'shield' },
  ];

  return (
    <>
      <AdminPageHead title="Settings" sub="Platform-wide configuration."/>

      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <nav className="bg-white rounded-xl border border-neutral-200 p-2 h-fit">
          {tabs.map(t=>(
            <button key={t.k} onClick={()=>setTab(t.k)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm mb-0.5 text-left ${tab===t.k?'bg-[color:var(--fern-800)] text-white':'hover:bg-neutral-50'}`}>
              <Icon name={t.i} className="w-4 h-4"/>{t.l}
            </button>
          ))}
        </nav>

        <div className="bg-white rounded-xl border border-neutral-200 p-6">
          {tab==='general' && (
            <div className="space-y-5">
              <h3 className="font-display text-xl">General settings</h3>
              <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Site name</span><input defaultValue="Fern India" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/></label>
              <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Tagline</span><input defaultValue="Interior Design · Furniture · AI Studio" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"/></label>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Timezone</span><select className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"><option>Asia/Kolkata (IST)</option></select></label>
                <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Currency</span><select className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm"><option>INR (₹)</option></select></label>
              </div>
              <button className="btn-primary px-5 py-2.5 rounded-md text-sm">Save changes</button>
            </div>
          )}
          {tab==='brand' && (
            <div className="space-y-5">
              <h3 className="font-display text-xl">Brand</h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Primary colour</span><div className="mt-2 flex gap-2"><span className="w-10 h-10 rounded bg-[color:var(--fern-800)]"/><input defaultValue="#143826" className="flex-1 px-3 py-2.5 border border-neutral-200 rounded-md text-sm font-mono"/></div></label>
                <label className="block"><span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Accent colour</span><div className="mt-2 flex gap-2"><span className="w-10 h-10 rounded bg-[color:var(--gold)]"/><input defaultValue="#b48a4a" className="flex-1 px-3 py-2.5 border border-neutral-200 rounded-md text-sm font-mono"/></div></label>
              </div>
            </div>
          )}
          {tab==='payment' && (
            <div className="space-y-5">
              <h3 className="font-display text-xl">Payment gateways</h3>
              {[['Razorpay','Connected'],['Stripe','Connected'],['PayU','Not connected'],['CCAvenue','Not connected']].map(([n,s])=>(
                <div key={n} className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg">
                  <div><div className="font-medium">{n}</div><div className="text-xs text-[color:var(--muted)]">{s}</div></div>
                  <button className="text-sm text-[color:var(--fern-800)] font-medium">{s==='Connected'?'Manage':'Connect'}</button>
                </div>
              ))}
            </div>
          )}
          {tab==='shipping' && (
            <div className="space-y-5">
              <h3 className="font-display text-xl">Shipping zones</h3>
              <p className="text-sm text-[color:var(--muted)]">Delivery pricing and partner integration.</p>
            </div>
          )}
          {tab==='notifications' && (
            <div className="space-y-5">
              <h3 className="font-display text-xl">Notification channels</h3>
              {['Order confirmation','Payment confirmation','Manufacturing updates','Dispatch updates','Delivery updates','Consultation reminders','Project milestones','Design approval requests','Payment reminders','Warranty reminders','Support ticket updates'].map(n=>(
                <div key={n} className="flex items-center justify-between py-2 border-b border-neutral-100 last:border-0">
                  <div className="text-sm">{n}</div>
                  <div className="flex gap-3 text-xs">
                    <label className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-[color:var(--fern-800)]"/>Email</label>
                    <label className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-[color:var(--fern-800)]"/>SMS</label>
                    <label className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-[color:var(--fern-800)]"/>WhatsApp</label>
                    <label className="flex items-center gap-1.5"><input type="checkbox" className="accent-[color:var(--fern-800)]"/>Push</label>
                  </div>
                </div>
              ))}
            </div>
          )}
          {tab==='integrations' && (
            <div className="space-y-4">
              <h3 className="font-display text-xl">Third-party integrations</h3>
              {[
                ['Google Maps',     'Delivery & location',     true],
                ['WhatsApp Business','Customer communication', true],
                ['Twilio SMS',     'OTP & transactional',      true],
                ['SendGrid',       'Email delivery',           true],
                ['Google Analytics','Site analytics',          true],
                ['Meta Pixel',     'Marketing tracking',       false],
                ['Zoho Books',     'Accounting sync',          false],
              ].map(([n,d,c])=>(
                <div key={n} className="flex items-center justify-between p-4 bg-neutral-50 rounded-lg">
                  <div>
                    <div className="font-medium flex items-center gap-2">{n} {c && <span className="text-[10px] bg-green-100 text-green-800 px-1.5 py-0.5 rounded">Connected</span>}</div>
                    <div className="text-xs text-[color:var(--muted)]">{d}</div>
                  </div>
                  <button className="text-sm text-[color:var(--fern-800)] font-medium">{c?'Configure':'Connect'}</button>
                </div>
              ))}
            </div>
          )}
          {tab==='security' && (
            <div className="space-y-5">
              <h3 className="font-display text-xl">Security</h3>
              <label className="flex items-center justify-between py-3 border-b border-neutral-100">
                <div><div className="font-medium">Two-factor authentication</div><div className="text-xs text-[color:var(--muted)]">Required for admin login</div></div>
                <input type="checkbox" defaultChecked className="accent-[color:var(--fern-800)] w-5 h-5"/>
              </label>
              <label className="flex items-center justify-between py-3 border-b border-neutral-100">
                <div><div className="font-medium">Session timeout</div><div className="text-xs text-[color:var(--muted)]">Auto logout after inactivity</div></div>
                <select className="px-3 py-1.5 border border-neutral-200 rounded-md text-sm"><option>30 minutes</option><option>1 hour</option><option>4 hours</option></select>
              </label>
              <label className="flex items-center justify-between py-3 border-b border-neutral-100">
                <div><div className="font-medium">Audit logging</div><div className="text-xs text-[color:var(--muted)]">Log sensitive admin actions</div></div>
                <input type="checkbox" defaultChecked className="accent-[color:var(--fern-800)] w-5 h-5"/>
              </label>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
