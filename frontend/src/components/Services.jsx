import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { SERVICES } from '../data/content.js';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function Services({ limit }) {
  const list = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <section id="services" className="py-20 md:py-28 bg-[color:var(--sand-50)]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-12">
          <SectionHead
            eyebrow="Interior Services"
            title="Design for every corner of your home."
            sub="From full-home turn-key projects to a single modular kitchen — handled end to end by our in-house designers and factory."
          />
          <Link to="/services" className="text-sm font-medium text-[color:var(--fern-800)] flex items-center gap-2 hover:gap-3 transition-all">
            View all services <Icon name="arrow" className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((s) => (
            <Link
              to={`/services/${toSlug(s.title)}`}
              key={s.title}
              className="group bg-white rounded-xl p-6 card-hover border border-neutral-100 block"
            >
              <div className="flex items-start justify-between">
                <div className="w-11 h-11 rounded-md bg-[color:var(--fern-50)] flex items-center justify-center">
                  <Icon name={s.icon} className="w-5 h-5 text-[color:var(--fern-800)]" />
                </div>
                <span className="text-[11px] uppercase tracking-widest text-[color:var(--muted)]">{s.price}</span>
              </div>
              <h3 className="font-display text-xl mt-5 text-[color:var(--fern-900)]">{s.title}</h3>
              <p className="text-sm text-[color:var(--muted)] mt-2">{s.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-[color:var(--fern-800)] font-medium group-hover:gap-2.5 transition-all">
                Explore service <Icon name="arrow" className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
