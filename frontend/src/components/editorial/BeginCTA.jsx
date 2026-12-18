import { useState } from 'react';

export default function BeginCTA() {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);

  return (
    <section className="py-20 md:py-32">
      <div className="max-w-[900px] mx-auto px-5 md:px-10 text-center">
        <div className="editorial-overline mb-5">Begin a project</div>
        <h2 className="font-display font-light text-[32px] md:text-[64px] leading-[1.02] tracking-[-.01em]">
          Have a space? <em>We'd love to see it.</em>
        </h2>
        <p className="mt-6 text-[color:var(--ink-2)] max-w-md mx-auto leading-[1.75]">
          A forty-five minute conversation with a principal designer. In studio, over video, or at your home. No cost.
        </p>
        <form onSubmit={(e)=>{e.preventDefault();if(email)setOk(true);}} className="mt-10 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            placeholder="Your email"
            className="flex-1 px-5 py-4 bg-transparent border border-[color:var(--line)] focus:border-[color:var(--ink)] focus:outline-none text-sm"
          />
          <button className="btn-solid">Request a call</button>
        </form>
        {ok && <div className="mt-4 text-sm text-[color:var(--fern-700)]">Thank you. A principal will call you within 48 hours.</div>}
        <div className="mt-5 text-[11px] text-[color:var(--muted)] tracking-widest uppercase">Or write to studio@fernindia.com</div>
      </div>
    </section>
  );
}
