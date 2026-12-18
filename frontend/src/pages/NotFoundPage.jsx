import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

export default function NotFoundPage() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8">
      <div className="font-display text-7xl md:text-9xl text-[color:var(--fern-900)]">404</div>
      <div className="font-display text-2xl md:text-3xl text-[color:var(--fern-900)] mt-4">This page is still in the design phase.</div>
      <p className="text-[color:var(--muted)] mt-3 max-w-md">The URL you were looking for doesn't exist (yet). Head back home or browse our shop.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="btn-primary px-5 py-3 rounded-md text-sm flex items-center gap-2">
          <Icon name="chevLeft" className="w-4 h-4" /> Back home
        </Link>
        <Link to="/shop" className="border border-[color:var(--fern-800)] text-[color:var(--fern-800)] px-5 py-3 rounded-md text-sm">
          Browse shop
        </Link>
      </div>
    </section>
  );
}
