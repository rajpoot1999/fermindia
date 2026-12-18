import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import RoomImg from '../components/RoomImg.jsx';

export default function LoginPage() {
  const navigate = useNavigate();
  return (
    <section className="min-h-[calc(100vh-200px)] grid lg:grid-cols-2">
      <div className="hidden lg:block relative">
        <RoomImg palette={['#efe2c9','#4b5d4f','#2a3a2b']} vibe="living" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <div className="font-display text-3xl italic">"Fern made buying a sofa feel like designing a home."</div>
          <div className="text-sm text-white/70 mt-3">Ananya Mehra · Bangalore</div>
        </div>
      </div>
      <div className="flex items-center justify-center p-8 md:p-16">
        <form onSubmit={(e)=>{e.preventDefault();navigate('/account');}} className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-[color:var(--fern-800)] flex items-center justify-center">
              <Icon name="leaf" className="w-5 h-5 text-white" />
            </div>
            <div className="font-display text-xl text-[color:var(--fern-900)] font-semibold tracking-wide">FERN</div>
          </Link>
          <h1 className="font-display text-3xl mt-10 text-[color:var(--fern-900)]">Welcome back</h1>
          <p className="text-sm text-[color:var(--muted)] mt-2">Sign in to your account to continue.</p>

          <div className="mt-8 space-y-4">
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Email or mobile</span>
              <input type="text" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm focus:outline-none focus:border-[color:var(--fern-700)]" required/>
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Password</span>
              <input type="password" className="mt-2 w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm focus:outline-none focus:border-[color:var(--fern-700)]" required/>
            </label>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-[color:var(--muted)]">
                <input type="checkbox" className="accent-[color:var(--fern-800)]" /> Remember me
              </label>
              <a href="#" className="text-[color:var(--fern-800)] font-medium">Forgot password?</a>
            </div>
            <button className="btn-primary w-full py-3 rounded-md text-sm flex items-center justify-center gap-2">
              Sign in <Icon name="arrow" className="w-4 h-4" />
            </button>
          </div>

          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-neutral-200" />
            <span className="text-xs text-[color:var(--muted)]">OR</span>
            <div className="flex-1 h-px bg-neutral-200" />
          </div>

          <div className="space-y-3">
            <button type="button" className="w-full border border-neutral-200 py-2.5 rounded-md text-sm flex items-center justify-center gap-3 hover:bg-neutral-50">
              <Icon name="globe" className="w-4 h-4" /> Continue with Google
            </button>
            <button type="button" className="w-full border border-neutral-200 py-2.5 rounded-md text-sm flex items-center justify-center gap-3 hover:bg-neutral-50">
              <Icon name="phone" className="w-4 h-4" /> Sign in with OTP
            </button>
          </div>

          <p className="mt-8 text-sm text-center text-[color:var(--muted)]">
            New to Fern? <Link to="/register" className="text-[color:var(--fern-800)] font-medium">Create an account</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
