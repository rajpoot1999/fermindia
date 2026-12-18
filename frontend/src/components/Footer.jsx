import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function Footer() {
  const columns = [
    { t: 'Interior', items: [
      { label: 'All services',       to: '/services' },
      { label: 'Modular kitchen',    to: '/services/modular-kitchen' },
      { label: 'Full home',          to: '/services/full-home-interior' },
      { label: 'Project portfolio',  to: '/projects' },
      { label: 'Budget calculator',  to: '/budget-calculator' },
    ]},
    { t: 'Shop', items: [
      { label: 'Sofas',         to: '/shop?category=Sofas' },
      { label: 'Beds',          to: '/shop?category=Beds' },
      { label: 'Wardrobes',     to: '/shop?category=Wardrobes' },
      { label: 'Dining',        to: '/shop?category=Dining' },
      { label: 'Room packages', to: '/packages' },
    ]},
    { t: 'AI & Tools', items: [
      { label: 'AI Room Makeover',   to: '/ai-studio' },
      { label: 'Virtual AR Try-On',  to: '/ar-tryon' },
      { label: 'Fit Checker',        to: '/fit-checker' },
      { label: 'Budget Optimizer',   to: '/room-optimizer' },
      { label: 'Care Assistant',     to: '/maintenance-assistant' },
    ]},
    { t: 'Account', items: [
      { label: 'My orders',     to: '/account/orders' },
      { label: 'My projects',   to: '/account/projects' },
      { label: 'My furniture',  to: '/account/lifetime' },
      { label: 'Upgrade & exchange', to: '/account/exchange' },
      { label: 'Contact',       to: '/contact' },
    ]},
  ];

  return (
    <footer className="bg-[color:var(--fern-900)] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 grid md:grid-cols-6 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-[color:var(--gold)] flex items-center justify-center">
              <Icon name="leaf" className="w-5 h-5 text-[color:var(--fern-900)]" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl text-white font-semibold tracking-wide">FERN</div>
              <div className="text-[10px] tracking-[0.3em] text-white/50 -mt-1">INDIA</div>
            </div>
          </Link>
          <p className="text-sm text-white/60 mt-4 max-w-xs">
            An integrated interior design, furniture commerce, and in-house manufacturing platform — one connected experience, from concept to installation.
          </p>
          <div className="mt-6 flex gap-3">
            {['instagram', 'facebook', 'pinterest', 'youtube'].map((s) => (
              <a key={s} href="#" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10">
                <Icon name={s} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        {columns.map((c) => (
          <div key={c.t}>
            <div className="text-xs uppercase tracking-widest text-[color:var(--gold)] font-medium">{c.t}</div>
            <ul className="mt-4 space-y-2.5">
              {c.items.map((i) => (
                <li key={i.label}><Link to={i.to} className="text-sm text-white/70 hover:text-white">{i.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Fern India Pvt Ltd. All rights reserved.</div>
          <div className="flex gap-5">
            <Link to="#" className="hover:text-white">Privacy</Link>
            <Link to="#" className="hover:text-white">Terms</Link>
            <Link to="#" className="hover:text-white">Returns</Link>
            <Link to="#" className="hover:text-white">Careers</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
