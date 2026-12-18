import PageHero from '../components/PageHero.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Icon from '../components/Icon.jsx';
import RoomImg from '../components/RoomImg.jsx';

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Fern India"
        title="Making beautiful homes an everyday reality."
        sub="We design, manufacture and install interiors — under one roof. Started in 2016, serving over 4,200 homes across 12 cities."
        crumbs={[{ label: 'About' }]}
      />

      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHead eyebrow="Our story" title="A furniture company that grew a design studio." />
            <p className="mt-6 text-[color:var(--muted)]">
              Fern India started in a 2,000 sq ft factory in Peenya, Bangalore, in 2016. The idea was simple — manufacture honest furniture, sold direct to customers, with no middleman markup. Within three years, customers kept asking the same question: "can you design my whole home?"
            </p>
            <p className="mt-4 text-[color:var(--muted)]">
              So we built a design studio alongside the factory. Today, we design interiors, manufacture the furniture used in them, and install it ourselves. One team. One accountability. One beautiful home at the end of it.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <RoomImg palette={['#efe2c9', '#4b5d4f', '#2a3a2b']} vibe="living" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[color:var(--sand-50)]">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <SectionHead eyebrow="By the numbers" title="Built for scale. Run with care." align="center" />
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[['4,200+','homes delivered'],['12','cities served'],['48','in-house designers'],['90,000','sq ft factory']].map(([n,l])=>(
              <div key={l}>
                <div className="font-display text-4xl md:text-5xl text-[color:var(--fern-900)]">{n}</div>
                <div className="text-sm text-[color:var(--muted)] mt-2">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <SectionHead eyebrow="What we stand for" title="Three promises we actually keep." align="center" />
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {i:'check',   t:'On-time delivery',   d:"We share your handover date upfront, and hit it. Last year, 94% of projects delivered on or before schedule."},
              {i:'shield',  t:'10-year warranty',   d:'Modular structure is covered for a decade. Hardware for the brand-specified period. Install workmanship for one year.'},
              {i:'leaf',    t:'Honest sourcing',    d:'Green Label HDHMR, FSC-certified timber where possible, zero formaldehyde emission compliance.'},
            ].map(x=>(
              <div key={x.t} className="bg-[color:var(--sand-50)] rounded-xl p-6">
                <Icon name={x.i} className="w-6 h-6 text-[color:var(--fern-800)]" />
                <div className="font-display text-xl mt-4 text-[color:var(--fern-900)]">{x.t}</div>
                <p className="text-sm text-[color:var(--muted)] mt-2">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
