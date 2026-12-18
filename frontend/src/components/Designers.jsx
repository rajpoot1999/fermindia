import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import DesignerAvatar from './DesignerAvatar.jsx';

export default function Designers() {
  const list = [
    { name: 'Ritu Khandelwal', role: 'Principal Designer · 12 yrs', city: 'Mumbai',    spec: 'Luxury Residential' },
    { name: 'Arjun Verma',     role: 'Senior Designer · 9 yrs',     city: 'Bangalore', spec: 'Modular Kitchens' },
    { name: 'Meera Pillai',    role: 'Associate Designer · 7 yrs',  city: 'Chennai',   spec: 'Boutique Apartments' },
    { name: 'Siddharth Bose',  role: 'Senior Designer · 10 yrs',    city: 'Pune',      spec: 'Commercial & Office' },
  ];

  return (
    <section id="designers" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-10">
          <SectionHead eyebrow="Meet the Designers" title="Principals who will actually design your home." />
          <a href="#" className="text-sm font-medium text-[color:var(--fern-800)] flex items-center gap-2 hover:gap-3 transition-all">
            All 48 designers <Icon name="arrow" className="w-4 h-4" />
          </a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.map((d, i) => (
            <div key={d.name} className="group">
              <div className="aspect-square rounded-2xl overflow-hidden"><DesignerAvatar seed={i} /></div>
              <div className="mt-4">
                <div className="font-display text-lg text-[color:var(--fern-900)]">{d.name}</div>
                <div className="text-xs text-[color:var(--muted)]">{d.role}</div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-widest text-[color:var(--gold)]">{d.spec}</span>
                  <span className="text-xs text-[color:var(--muted)] flex items-center gap-1">
                    <Icon name="pin" className="w-3 h-3" />{d.city}
                  </span>
                </div>
                <button className="mt-4 w-full border border-[color:var(--fern-800)] text-[color:var(--fern-800)] py-2 rounded-md text-xs font-medium hover:bg-[color:var(--fern-800)] hover:text-white transition">
                  Book with {d.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
