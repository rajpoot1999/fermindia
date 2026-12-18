import { useState } from 'react';
import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import Icon from '../../components/Icon.jsx';

const sections = [
  { t:'Homepage banners',   c:4, s:'Published' },
  { t:'Hero sections',      c:3, s:'Published' },
  { t:'Promotional banners',c:6, s:'Active' },
  { t:'Service pages',      c:14, s:'Published' },
  { t:'About us',           c:1, s:'Published' },
  { t:'FAQ',                c:28, s:'Published' },
  { t:'Blog posts',         c:46, s:'Published' },
  { t:'Testimonials',       c:84, s:'Published' },
  { t:'Project galleries',  c:120, s:'Published' },
  { t:'Footer links',       c:24, s:'Active' },
  { t:'Navigation menus',   c:3, s:'Active' },
  { t:'Landing pages',      c:8, s:'Draft' },
];

export default function AdminCMS() {
  const [tab, setTab] = useState('All');
  return (
    <>
      <AdminPageHead
        title="CMS & content"
        sub="Manage every page, banner, blog, testimonial — no developer needed."
        actions={
          <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
            <Icon name="plus" className="w-4 h-4" /> New page
          </button>
        }
      />

      <div className="flex gap-2 mb-5 border-b border-neutral-200">
        {['All','Pages','Banners','Blog','Media'].map(t=>(
          <button key={t} onClick={()=>setTab(t)} className={`px-4 py-3 text-sm border-b-2 -mb-px ${tab===t?'border-[color:var(--fern-800)] text-[color:var(--fern-800)] font-medium':'border-transparent text-[color:var(--muted)]'}`}>{t}</button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map(s=>(
          <div key={s.t} className="bg-white rounded-xl border border-neutral-200 p-5 hover:border-[color:var(--fern-700)] cursor-pointer">
            <div className="flex items-start justify-between">
              <Icon name="layers" className="w-5 h-5 text-[color:var(--fern-800)]"/>
              <StatusBadge status={s.s}/>
            </div>
            <div className="font-display text-lg mt-4 text-[color:var(--fern-900)]">{s.t}</div>
            <div className="text-xs text-[color:var(--muted)] mt-1">{s.c} items</div>
            <div className="mt-4 flex items-center gap-3 text-xs">
              <button className="text-[color:var(--fern-800)] font-medium">Manage</button>
              <button className="text-[color:var(--muted)]">Preview</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
