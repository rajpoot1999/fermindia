import { useState } from 'react';
import SectionHead from './SectionHead.jsx';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (email) setOk(true);
  };

  return (
    <section className="py-20 md:py-28 bg-[color:var(--fern-900)] text-white">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <SectionHead eyebrow="Stay in the loop" title="Design inspiration, factory updates, early offers." align="center" theme="light" />
        <form onSubmit={submit} className="mt-10 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="your@email.com"
            className="flex-1 px-4 py-3.5 rounded-md text-[color:var(--ink)] text-sm focus:outline-none"
          />
          <button className="bg-[color:var(--gold)] hover:bg-[#9d7638] transition px-6 py-3.5 rounded-md text-sm font-medium">
            Subscribe
          </button>
        </form>
        {ok && <p className="text-sm text-[color:var(--gold)] mt-4">You're in. Welcome to the Fern journal.</p>}
        <p className="text-xs text-white/50 mt-4">One email a month. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
