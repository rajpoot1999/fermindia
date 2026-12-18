import { useState, useEffect } from 'react';
import { Outlet, NavLink, Link, useLocation } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

const navGroups = [
  {
    label: 'Overview',
    items: [
      { to: '/admin',           label: 'Dashboard',  icon: 'layers',  end: true },
      { to: '/admin/analytics', label: 'Analytics',  icon: 'spark' },
    ],
  },
  {
    label: 'Commerce',
    items: [
      { to: '/admin/products',   label: 'Products',   icon: 'bag' },
      { to: '/admin/inventory',  label: 'Inventory',  icon: 'layers' },
      { to: '/admin/orders',     label: 'Orders',     icon: 'truck',    badge: '12' },
      { to: '/admin/coupons',    label: 'Coupons',    icon: 'tag' },
    ],
  },
  {
    label: 'Interior',
    items: [
      { to: '/admin/leads',       label: 'Leads / CRM',  icon: 'chat',   badge: '28' },
      { to: '/admin/int-projects',label: 'Projects',     icon: 'hammer' },
      { to: '/admin/designs',     label: 'Designs',      icon: 'palette' },
      { to: '/admin/manufacturing',label:'Manufacturing',icon: 'office' },
    ],
  },
  {
    label: 'People',
    items: [
      { to: '/admin/customers',   label: 'Customers',    icon: 'user' },
      { to: '/admin/staff',       label: 'Staff & Roles',icon: 'shield' },
      { to: '/admin/suppliers',   label: 'Suppliers',    icon: 'truck' },
    ],
  },
  {
    label: 'Support',
    items: [
      { to: '/admin/tickets',     label: 'Tickets',     icon: 'chat',  badge: '7' },
      { to: '/admin/reviews',     label: 'Reviews',     icon: 'star' },
      { to: '/admin/notifications',label: 'Notifications',icon: 'mail' },
    ],
  },
  {
    label: 'System',
    items: [
      { to: '/admin/cms',          label: 'CMS / Content',icon: 'globe' },
      { to: '/admin/ai',           label: 'AI Panel',     icon: 'spark' },
      { to: '/admin/ai-providers', label: 'AI Providers', icon: 'layers' },
      { to: '/admin/reports',      label: 'Reports',      icon: 'layers' },
      { to: '/admin/settings',     label: 'Settings',     icon: 'shield' },
    ],
  },
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen bg-neutral-50 flex">
        {/* Sidebar */}
        <aside className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-[color:var(--fern-900)] text-white z-50 overflow-y-auto transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <Link to="/admin" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-[color:var(--gold)] flex items-center justify-center">
                <Icon name="leaf" className="w-5 h-5 text-[color:var(--fern-900)]" />
              </div>
              <div className="leading-tight">
                <div className="font-display text-lg text-white font-semibold tracking-wide">FERN</div>
                <div className="text-[9px] tracking-[0.3em] text-white/50 -mt-0.5">ADMIN PANEL</div>
              </div>
            </Link>
            <button onClick={() => setOpen(false)} className="lg:hidden text-white"><Icon name="close" /></button>
          </div>
          <nav className="p-3 pb-10">
            {navGroups.map((g) => (
              <div key={g.label} className="mb-5">
                <div className="px-3 text-[10px] uppercase tracking-[.3em] text-white/40 mb-2">{g.label}</div>
                {g.items.map((n) => (
                  <NavLink
                    key={n.to}
                    to={n.to}
                    end={n.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm mb-0.5 transition ${
                        isActive
                          ? 'bg-white/10 text-white font-medium'
                          : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    <Icon name={n.icon} className="w-4 h-4 flex-shrink-0" />
                    <span className="flex-1">{n.label}</span>
                    {n.badge && <span className="bg-[color:var(--gold)] text-white text-[10px] px-1.5 py-0.5 rounded-full">{n.badge}</span>}
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        {/* Mobile overlay */}
        {open && <div onClick={() => setOpen(false)} className="fixed inset-0 bg-black/60 z-40 lg:hidden" />}

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top bar */}
          <header className="sticky top-0 z-30 bg-white border-b border-neutral-200">
            <div className="px-4 md:px-6 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <button onClick={() => setOpen(true)} className="lg:hidden p-2 -ml-2"><Icon name="menu" /></button>
                <div className="relative flex-1 max-w-md">
                  <Icon name="search" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]" />
                  <input placeholder="Search products, orders, customers…" className="w-full pl-9 pr-3 py-2 bg-neutral-50 border border-neutral-200 rounded-md text-sm focus:outline-none focus:border-[color:var(--fern-700)] focus:bg-white" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link to="/" className="hidden md:flex items-center gap-1.5 text-xs text-[color:var(--muted)] hover:text-[color:var(--fern-800)] px-3 py-2">
                  <Icon name="globe" className="w-3.5 h-3.5" /> View site
                </Link>
                <button className="p-2 hover:bg-neutral-100 rounded-md relative" onClick={() => setNotifOpen(!notifOpen)}>
                  <Icon name="mail" className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>
                <button className="p-2 hover:bg-neutral-100 rounded-md"><Icon name="chat" className="w-5 h-5" /></button>
                <div className="ml-2 flex items-center gap-2 pl-3 border-l border-neutral-200">
                  <div className="w-8 h-8 rounded-full bg-[color:var(--fern-800)] text-white flex items-center justify-center text-sm font-medium">R</div>
                  <div className="hidden md:block leading-tight">
                    <div className="text-xs font-medium">Ritu K.</div>
                    <div className="text-[10px] text-[color:var(--muted)]">Super Admin</div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 md:p-6 overflow-x-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
