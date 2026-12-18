import { Outlet, NavLink, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Icon from '../components/Icon.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

const navItems = [
  { to: '/account',               label: 'Dashboard',       icon: 'layers',    end: true },
  { to: '/account/orders',        label: 'My Orders',       icon: 'bag' },
  { to: '/account/projects',      label: 'My Projects',     icon: 'hammer' },
  { to: '/account/collaboration', label: 'Collaboration',   icon: 'chat' },
  { to: '/account/saved-designs', label: 'Saved Designs',   icon: 'heart' },
  { to: '/account/lifetime',      label: 'Furniture',       icon: 'shield' },
  { to: '/account/exchange',      label: 'Upgrade & Exch.', icon: 'arrow' },
  { to: '/account/profile',       label: 'Profile',         icon: 'user' },
];

export default function DashboardLayout() {
  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen bg-[color:var(--sand-50)]">
        <header className="bg-white border-b border-neutral-200 sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[color:var(--fern-800)] flex items-center justify-center">
                <Icon name="leaf" className="w-4 h-4 text-white" />
              </div>
              <div className="leading-tight">
                <div className="font-display text-base text-[color:var(--fern-900)] font-semibold tracking-wide">FERN</div>
                <div className="text-[9px] tracking-[0.3em] text-[color:var(--muted)] -mt-0.5">ACCOUNT</div>
              </div>
            </Link>
            <div className="flex items-center gap-3 text-sm">
              <Link to="/" className="text-[color:var(--muted)] hover:text-[color:var(--fern-800)]">← Back to site</Link>
              <button className="w-9 h-9 rounded-full bg-[color:var(--fern-50)] flex items-center justify-center">
                <Icon name="user" className="w-4 h-4 text-[color:var(--fern-800)]" />
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid lg:grid-cols-[240px_1fr] gap-8">
          <aside className="lg:sticky lg:top-20 lg:self-start">
            <nav className="bg-white rounded-xl p-2 border border-neutral-200">
              {navItems.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm mb-1 transition ${
                      isActive
                        ? 'bg-[color:var(--fern-800)] text-white'
                        : 'text-[color:var(--ink)] hover:bg-[color:var(--sand-50)]'
                    }`
                  }
                >
                  <Icon name={n.icon} className="w-4 h-4" />
                  {n.label}
                </NavLink>
              ))}
            </nav>
          </aside>

          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
