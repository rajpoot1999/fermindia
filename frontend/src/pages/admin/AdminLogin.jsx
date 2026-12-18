import { Link, useNavigate } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';

export default function AdminLogin() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[color:var(--fern-900)] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-30"/>
      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl">
          <Link to="/" className="flex items-center gap-2 justify-center">
            <div className="w-10 h-10 rounded-full bg-[color:var(--fern-800)] flex items-center justify-center">
              <Icon name="leaf" className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-xl text-[color:var(--fern-900)] font-semibold tracking-wide">FERN</div>
              <div className="text-[10px] tracking-[0.3em] text-[color:var(--muted)] -mt-1">ADMIN PANEL</div>
            </div>
          </Link>

          <h1 className="font-display text-2xl mt-8 text-center">Sign in to Admin</h1>
          <p className="text-sm text-[color:var(--muted)] text-center mt-1">Authorised employees only.</p>

          <form onSubmit={(e)=>{e.preventDefault();navigate('/admin');}} className="mt-8 space-y-4">
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Work email</span>
              <input type="email" placeholder="you@fernindia.com" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm focus:outline-none focus:border-[color:var(--fern-700)]" required/>
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Password</span>
              <input type="password" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm focus:outline-none focus:border-[color:var(--fern-700)]" required/>
            </label>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-[color:var(--muted)]">
                <input type="checkbox" className="accent-[color:var(--fern-800)]"/>Trust this device for 30 days
              </label>
              <a href="#" className="text-[color:var(--fern-800)] font-medium">Forgot?</a>
            </div>
            <button className="btn-primary w-full py-3 rounded-md text-sm flex items-center justify-center gap-2">
              <Icon name="shield" className="w-4 h-4"/> Sign in
            </button>
          </form>

          <div className="mt-6 p-3 bg-neutral-50 rounded-md text-xs text-[color:var(--muted)] text-center">
            2FA required · All actions are audit-logged
          </div>
        </div>

        <div className="text-center text-white/60 text-xs mt-6">
          <Link to="/" className="hover:text-white">← Back to public site</Link>
        </div>
      </div>
    </div>
  );
}
