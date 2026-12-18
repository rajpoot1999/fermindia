import { Link } from 'react-router-dom';
import Icon from '../Icon.jsx';

const features = [
  { num:'I',    t:'AI Room Makeover',    d:'Upload a photo. See it redesigned.',           to:'/ai-studio' },
  { num:'II',   t:'Virtual AR Try-On',   d:'Place any Fern piece in your room with AR.',   to:'/ar-tryon' },
  { num:'III',  t:'Fit Checker',         d:'Will it fit through the door? One click.',     to:'/fit-checker' },
  { num:'IV',   t:'Budget Optimizer',    d:'Set a budget. Get a curated room.',            to:'/room-optimizer' },
  { num:'V',    t:'Room Packages',       d:'Whole rooms, one cart. Designer-curated.',     to:'/packages' },
  { num:'VI',   t:'Customisation Studio',d:'Fabric, finish, size — tune it to your home.', to:'/shop/astor-3-seater-sofa/customise' },
  { num:'VII',  t:'Care Assistant',      d:'AI first-aid for stains, squeaks, polish.',    to:'/maintenance-assistant' },
  { num:'VIII', t:'Lifetime Tracker',    d:'Warranty, care, service — all in one place.',  to:'/account/lifetime' },
];

export default function Capabilities() {
  return (
    <section className="py-16 md:py-24 bg-[color:var(--paper-2)]">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 mb-10 md:mb-14">
          <div className="md:col-span-5">
            <div className="font-display font-light text-6xl md:text-7xl text-[color:var(--muted)] leading-none mb-4">06</div>
            <div className="editorial-overline mb-3">The toolkit</div>
            <h2 className="font-display font-light text-[32px] md:text-[52px] leading-[1.05] tracking-[-.01em]">
              Eight ways we <em>help</em> you decide.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 self-end">
            <p className="text-[color:var(--ink-2)] text-[15px] leading-[1.8]">
              Buying furniture used to mean guessing — scale, fit, style. Not anymore. From AI room previews to AR scale checks, every tool here exists so you don't need a second opinion from a friend who &ldquo;knows interiors.&rdquo;
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-y-14">
          {features.map(f => (
            <Link to={f.to} key={f.num} className="group block">
              <div className="editorial-overline">N° {f.num}</div>
              <h3 className="font-display text-xl md:text-2xl mt-2 font-light leading-[1.2]">{f.t}</h3>
              <p className="text-sm text-[color:var(--ink-2)] mt-3 leading-[1.65]">{f.d}</p>
              <div className="mt-4 text-[11px] uppercase tracking-[.2em] text-[color:var(--muted)] flex items-center gap-2 group-hover:text-[color:var(--ink)] group-hover:gap-3 transition-all">
                Try it <Icon name="arrow" className="w-3 h-3"/>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
