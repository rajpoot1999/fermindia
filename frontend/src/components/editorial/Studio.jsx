import RoomImg from '../RoomImg.jsx';

export default function Studio() {
  const stats = [
    { n:'4,286',  l:'Homes' },
    { n:'48',     l:'Designers' },
    { n:'12',     l:'Cities' },
    { n:'10',     l:'Yr Warranty' },
  ];
  return (
    <section className="py-16 md:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-12 gap-8 md:gap-16 items-center">
          <div className="md:col-span-5">
            <div className="aspect-[4/5] overflow-hidden">
              <RoomImg palette={['#c5b48d','#d7c4a0','#8a6f52']} vibe="dining"/>
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="font-display font-light text-6xl md:text-7xl text-[color:var(--muted)] leading-none mb-5">04</div>
            <div className="editorial-overline mb-4">The studio</div>
            <h2 className="font-display font-light text-[32px] md:text-[56px] leading-[1.05] tracking-[-.01em]">
              Since <em>2016,</em><br/>
              one address<br/>
              for the whole home.
            </h2>
            <p className="mt-7 text-[15px] md:text-[16.5px] leading-[1.8] text-[color:var(--ink-2)] max-w-lg">
              Fern India began as a 2,000 sq ft workshop in Peenya. Today we are a hundred-person studio across twelve cities — but still, every piece passes through the same two hands at the factory before it reaches your home.
            </p>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 border-t border-[color:var(--line)] pt-7">
              {stats.map(s => (
                <div key={s.l}>
                  <div className="font-display text-3xl md:text-4xl font-light">{s.n}</div>
                  <div className="editorial-overline mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
