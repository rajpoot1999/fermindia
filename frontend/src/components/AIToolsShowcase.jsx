import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

const tools = [
  {
    to:'/ai-studio',
    icon:'spark',
    tag:'AI',
    title:'AI Room Makeover',
    desc:'Upload a photo. Pick a style. See your room reimagined in 7 seconds — with matching Fern furniture.',
    cta:'Upload room →',
    big: true,
  },
  {
    to:'/ar-tryon',
    icon:'camera',
    tag:'AR',
    title:'Virtual AR Try-On',
    desc:'Point your phone. Place any sofa in your room at real size.',
    cta:'Try in AR',
  },
  {
    to:'/fit-checker',
    icon:'ruler',
    tag:'Smart',
    title:'Fit Checker',
    desc:'Will it fit through your door? Check in 10 seconds.',
    cta:'Check fit',
  },
  {
    to:'/room-optimizer',
    icon:'rupee',
    tag:'Smart',
    title:'Budget Optimizer',
    desc:'Set a budget. Get a complete room combination.',
    cta:'Optimize',
  },
  {
    to:'/packages',
    icon:'layers',
    tag:'New',
    title:'Room Packages',
    desc:'Whole rooms, one cart. Designer-curated bundles.',
    cta:'Browse sets',
  },
  {
    to:'/shop/astor-3-seater-sofa/customise',
    icon:'palette',
    tag:'Custom',
    title:'Customisation Studio',
    desc:'Change fabric, finish, size. See it change live.',
    cta:'Customise',
  },
  {
    to:'/maintenance-assistant',
    icon:'chat',
    tag:'AI',
    title:'Care Assistant',
    desc:'Stain? Squeak? Our AI gives you first-aid.',
    cta:'Ask AI',
  },
];

export default function AIToolsShowcase() {
  const [big, ...rest] = tools;

  return (
    <section className="py-20 md:py-28 bg-[color:var(--fern-900)] text-white relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-20"/>
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHead
            eyebrow="AI & Tools"
            title="Design, decide, buy — smarter."
            sub="Seven tools that make buying furniture and designing a home actually simple. Built into Fern, free to use."
            theme="light"
          />
          <Link to="/ai-studio" className="text-sm font-medium text-[color:var(--gold)] flex items-center gap-2 hover:gap-3 transition-all">
            Explore all tools <Icon name="arrow" className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* Big feature — AI Room Makeover */}
          <Link to={big.to} className="group lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-white/10 to-white/5 border border-white/15 rounded-2xl p-6 md:p-10 relative overflow-hidden hover:border-[color:var(--gold)]/50 transition-all">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[color:var(--gold)]/10 blur-3xl rounded-full -translate-y-20 translate-x-20"/>
            <div className="relative">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-[10px] uppercase tracking-[.3em] text-[color:var(--gold)] font-medium bg-[color:var(--gold)]/10 border border-[color:var(--gold)]/30 px-2.5 py-1 rounded-full">{big.tag}</span>
                <span className="text-[10px] uppercase tracking-[.3em] text-white/50">Featured</span>
              </div>
              <div className="w-16 h-16 rounded-xl bg-[color:var(--gold)]/20 flex items-center justify-center mb-6">
                <Icon name={big.icon} className="w-7 h-7 text-[color:var(--gold)]"/>
              </div>
              <h3 className="font-display text-3xl md:text-5xl leading-[1.05]">{big.title}</h3>
              <p className="mt-5 text-white/70 text-base md:text-lg max-w-xl leading-relaxed">{big.desc}</p>

              {/* mini visual */}
              <div className="mt-8 grid grid-cols-4 gap-2 max-w-md">
                {['#d9c9a7','#efe2c9','#dde8ea','#eaddc1'].map(c => (
                  <div key={c} className="aspect-square rounded-lg" style={{background: c}}/>
                ))}
              </div>

              <div className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 bg-[color:var(--gold)] text-white rounded-md text-sm font-medium group-hover:gap-3 transition-all">
                {big.cta}
              </div>
            </div>
          </Link>

          {/* Small tool cards */}
          {rest.map(t => (
            <Link key={t.to} to={t.to} className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-[color:var(--gold)]/40 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 rounded-lg bg-[color:var(--gold)]/15 flex items-center justify-center">
                  <Icon name={t.icon} className="w-5 h-5 text-[color:var(--gold)]"/>
                </div>
                <span className="text-[9px] uppercase tracking-[.3em] text-[color:var(--gold)] font-medium bg-[color:var(--gold)]/10 border border-[color:var(--gold)]/20 px-2 py-0.5 rounded-full">{t.tag}</span>
              </div>
              <h4 className="font-display text-xl text-white">{t.title}</h4>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">{t.desc}</p>
              <div className="mt-4 text-sm text-[color:var(--gold)] flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                {t.cta} <Icon name="arrow" className="w-3.5 h-3.5"/>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom callout: lifetime + exchange + collaboration */}
        <div className="mt-8 grid md:grid-cols-3 gap-5">
          {[
            {to:'/account/lifetime',     icon:'shield', t:'Furniture Lifetime Tracker', d:'Warranty + care + service — for every piece you own.'},
            {to:'/account/collaboration',icon:'chat',   t:'Design Collaboration Room',   d:'Approve designs, leave comments, track decisions.'},
            {to:'/account/exchange',     icon:'arrow',  t:'Upgrade & Exchange',          d:'Trade in old Fern pieces. Credit against new ones.'},
          ].map(x=>(
            <Link key={x.to} to={x.to} className="group flex items-center gap-4 p-5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition">
              <div className="w-10 h-10 rounded-lg bg-[color:var(--gold)]/15 flex items-center justify-center flex-shrink-0">
                <Icon name={x.icon} className="w-5 h-5 text-[color:var(--gold)]"/>
              </div>
              <div className="min-w-0">
                <div className="font-medium text-white">{x.t}</div>
                <div className="text-xs text-white/60 mt-0.5 truncate">{x.d}</div>
              </div>
              <Icon name="arrow" className="w-4 h-4 text-white/40 group-hover:text-[color:var(--gold)] group-hover:translate-x-1 transition-all ml-auto flex-shrink-0"/>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
