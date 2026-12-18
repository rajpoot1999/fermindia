import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Icon from './Icon.jsx';

const navLinks = [
  { to: '/services',          label: 'Interior Design' },
  { to: '/shop',              label: 'Furniture Shop' },
  { to: '/projects',          label: 'Projects' },
  { to: '/ai-studio',         label: 'AI Studio' },
  { to: '/packages',          label: 'Packages' },
  { to: '/designers',         label: 'Designers' },
];

const toolsLinks = [
  { to: '/ai-studio',             label: 'AI Room Makeover',    icon: 'spark' },
  { to: '/ar-tryon',              label: 'Virtual AR Try-On',    icon: 'camera' },
  { to: '/fit-checker',           label: 'Fit Checker',          icon: 'ruler' },
  { to: '/room-optimizer',        label: 'Budget Optimizer',     icon: 'rupee' },
  { to: '/packages',              label: 'Room Packages',        icon: 'layers' },
  { to: '/maintenance-assistant', label: 'Care Assistant',       icon: 'shield' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', s);
    return () => window.removeEventListener('scroll', s);
  }, []);

  return (
    <>
      <div className="bg-[color:var(--fern-900)] text-white text-xs py-2 px-4 flex items-center justify-center gap-6">
        <span className="hidden sm:inline">Free design consultation across 12 cities</span>
        <span>•</span>
        <span>10 yr warranty on modular</span>
        <span className="hidden md:inline">•</span>
        <span className="hidden md:inline">EMI from ₹4,999/mo</span>
      </div>
      <header className={`sticky top-0 z-40 transition-all ${scrolled ? 'bg-white/95 backdrop-blur shadow-sm' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-[color:var(--fern-800)] flex items-center justify-center">
              <Icon name="leaf" className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl text-[color:var(--fern-900)] font-semibold tracking-wide">FERN</div>
              <div className="text-[10px] tracking-[0.3em] text-[color:var(--muted)] -mt-1">INDIA</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm text-[color:var(--ink)]">
            {navLinks.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `hover:text-[color:var(--fern-700)] transition ${isActive ? 'text-[color:var(--fern-800)] font-medium' : ''}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <div
              className="relative"
              onMouseEnter={()=>setToolsOpen(true)}
              onMouseLeave={()=>setToolsOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-[color:var(--fern-700)]">
                Tools <Icon name="arrowDown" className="w-3 h-3"/>
              </button>
              {toolsOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-72">
                  <div className="bg-white rounded-xl shadow-2xl border border-neutral-100 p-2">
                    <div className="px-3 pt-2 pb-1 text-[10px] uppercase tracking-widest text-[color:var(--gold)] font-medium">AI & Tools</div>
                    {toolsLinks.map(t => (
                      <Link key={t.to} to={t.to} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[color:var(--fern-50)] transition">
                        <div className="w-8 h-8 rounded-md bg-[color:var(--fern-50)] flex items-center justify-center flex-shrink-0">
                          <Icon name={t.icon} className="w-4 h-4 text-[color:var(--fern-800)]"/>
                        </div>
                        <span className="text-sm">{t.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <button className="hidden md:flex items-center gap-2 px-3 py-2 text-sm hover:bg-neutral-100 rounded-md">
              <Icon name="search" className="w-4 h-4" /><span>Search</span>
            </button>
            <Link to="/account" className="hidden md:flex p-2 hover:bg-neutral-100 rounded-md"><Icon name="user" /></Link>
            <button className="hidden md:flex p-2 hover:bg-neutral-100 rounded-md"><Icon name="heart" /></button>
            <Link to="/cart" className="hidden md:flex p-2 hover:bg-neutral-100 rounded-md relative">
              <Icon name="bag" />
              <span className="absolute -top-0.5 -right-0.5 bg-[color:var(--gold)] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
            </Link>
            <button
              onClick={() => navigate('/book-consultation')}
              className="btn-primary hidden md:inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm"
            >
              Book Consultation <Icon name="arrow" className="w-4 h-4" />
            </button>
            <button onClick={() => setOpen(true)} className="lg:hidden p-2"><Icon name="menu" /></button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 bg-black/60 z-50 lg:hidden" onClick={() => setOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-80 bg-white overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 flex justify-between items-center border-b border-neutral-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[color:var(--fern-800)] flex items-center justify-center">
                  <Icon name="leaf" className="w-4 h-4 text-white" />
                </div>
                <span className="font-display text-lg">FERN</span>
              </div>
              <button onClick={() => setOpen(false)}><Icon name="close" /></button>
            </div>
            <nav className="p-5">
              <div className="space-y-1">
                {navLinks.map((n) => (
                  <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-3 px-3 hover:bg-neutral-50 rounded-md">{n.label}</Link>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-100">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--gold)] font-medium px-3 mb-3">AI & Tools</div>
                <div className="space-y-1">
                  {toolsLinks.map(t => (
                    <Link key={t.to} to={t.to} onClick={() => setOpen(false)} className="flex items-center gap-3 px-3 py-2.5 hover:bg-[color:var(--fern-50)] rounded-md text-sm">
                      <Icon name={t.icon} className="w-4 h-4 text-[color:var(--fern-800)]"/>
                      {t.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-neutral-100 text-sm space-y-1">
                <Link to="/account" onClick={() => setOpen(false)} className="block py-2.5 px-3">My Account</Link>
                <Link to="/cart" onClick={() => setOpen(false)} className="block py-2.5 px-3">Cart (2)</Link>
                <Link to="/contact" onClick={() => setOpen(false)} className="block py-2.5 px-3">Contact</Link>
              </div>

              <button
                onClick={() => { setOpen(false); navigate('/book-consultation'); }}
                className="btn-primary mt-6 w-full py-3 rounded-md"
              >
                Book Consultation
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
