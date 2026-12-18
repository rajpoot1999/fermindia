import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import RoomImg from '../components/RoomImg.jsx';

export default function RegisterPage() {
  const navigate = useNavigate();
  return (
    <section className="min-h-[calc(100vh-200px)] grid lg:grid-cols-2">
      <div className="flex items-center justify-center p-8 md:p-16">
        <form onSubmit={(e)=>{e.preventDefault();navigate('/account');}} className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-[color:var(--fern-800)] flex items-center justify-center">
              <Icon name="leaf" className="w-5 h-5 text-white" />
            </div>
            <div className="font-display text-xl text-[color:var(--fern-900)] font-semibold tracking-wide">FERN</div>
          </Link>
          <h1 className="font-display text-3xl mt-10 text-[color:var(--fern-900)]">Create your account</h1>
          <p className="text-sm text-[color:var(--muted)] mt-2">One account for interior design and furniture shopping.</p>

          <div className="mt-8 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="First name" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm" required/>
              <input placeholder="Last name" className="px-3 py-2.5 border border-neutral-200 rounded-md text-sm" required/>
            </div>
            <input type="email" placeholder="Email address" className="w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm" required/>
            <input type="tel" placeholder="Mobile number" className="w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm" required/>
            <input type="password" placeholder="Create password" className="w-full px-3 py-2.5 border border-neutral-200 rounded-md text-sm" required/>
            <label className="flex items-start gap-2 text-xs text-[color:var(--muted)]">
              <input type="checkbox" className="accent-[color:var(--fern-800)] mt-0.5" required/>
              I agree to the <a href="#" className="text-[color:var(--fern-800)]">Terms</a> and <a href="#" className="text-[color:var(--fern-800)]">Privacy Policy</a>.
            </label>
            <button className="btn-primary w-full py-3 rounded-md text-sm flex items-center justify-center gap-2">
              Create account <Icon name="arrow" className="w-4 h-4" />
            </button>
          </div>

          <p className="mt-8 text-sm text-center text-[color:var(--muted)]">
            Already have an account? <Link to="/login" className="text-[color:var(--fern-800)] font-medium">Sign in</Link>
          </p>
        </form>
      </div>
      <div className="hidden lg:block relative">
        <RoomImg palette={['#eaddc1','#7b7055','#2a2a2a']} vibe="kitchen" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <div className="font-display text-3xl italic">Design, customise, purchase — one account, one home.</div>
          <div className="text-sm text-white/70 mt-3">Access AI design, shop furniture, and track your interior project in one place.</div>
        </div>
      </div>
    </section>
  );
}
