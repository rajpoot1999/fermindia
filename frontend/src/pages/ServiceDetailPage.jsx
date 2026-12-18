import { useParams, Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import SectionHead from '../components/SectionHead.jsx';
import Icon from '../components/Icon.jsx';
import RoomImg from '../components/RoomImg.jsx';
import { SERVICES } from '../data/content.js';

const toSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => toSlug(s.title) === slug) || SERVICES[0];

  const benefits = [
    'In-house factory — no middlemen markup',
    'Transparent live manufacturing tracker',
    '10-year warranty on modular structure',
    'On-site QC walkthrough before handover',
  ];

  const faqs = [
    { q: 'How long does this service take?',       a: 'Depending on scope, between 3 weeks and 8 weeks from advance payment. Timelines are shared upfront in your project plan.' },
    { q: 'What is included in the estimate?',       a: 'Material, labour, design, installation and GST. Site civil work, if any, is itemised separately after measurement.' },
    { q: 'Can I customise materials and finishes?', a: 'Yes. We offer a wide library of tested materials. Our designers match choices to your style, budget and maintenance preferences.' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Interior Service"
        title={service.title}
        sub={service.desc}
        crumbs={[{ label: 'Services', to: '/services' }, { label: service.title }]}
      >
        <div className="flex flex-wrap gap-3 mt-4">
          <Link to="/book-consultation" className="btn-primary bg-[color:var(--gold)] hover:bg-[#9d7638] px-5 py-3 rounded-md text-sm font-medium flex items-center gap-2">
            Book free consultation <Icon name="arrow" className="w-4 h-4" />
          </Link>
          <Link to="/budget-calculator" className="btn-ghost px-5 py-3 rounded-md text-sm flex items-center gap-2">
            <Icon name="rupee" className="w-4 h-4" /> Estimate budget
          </Link>
        </div>
      </PageHero>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden">
              <RoomImg palette={['#efe2c9', '#4b5d4f', '#2a3a2b']} vibe="living" />
            </div>
            <div>
              <SectionHead eyebrow="Overview" title={`What's included in ${service.title}`} />
              <p className="text-[color:var(--muted)] mt-5">
                Our {service.title.toLowerCase()} package is designed end to end — from the first design conversation through manufacturing, installation and handover. Every finish is pre-tested, every component is covered under warranty, and every project is tracked live in your dashboard.
              </p>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
                {benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Icon name="check" className="w-4 h-4 text-[color:var(--fern-700)] mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHead eyebrow="Project Process" title="Six steps. One beautiful home." />
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {['Enquiry','Site visit','Design & quote','Factory build','Site execution','Handover'].map((s, i) => (
                  <div key={s} className="bg-[color:var(--sand-50)] rounded-lg p-4">
                    <div className="font-display text-xl text-[color:var(--gold)]">0{i+1}</div>
                    <div className="font-medium mt-1">{s}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHead eyebrow="FAQ" title="Common questions." />
              <div className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
                {faqs.map((f, i) => (
                  <details key={i} className="group py-5">
                    <summary className="flex items-center justify-between gap-4">
                      <span className="font-display text-lg text-[color:var(--fern-900)]">{f.q}</span>
                      <span className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center group-open:bg-[color:var(--fern-800)] group-open:text-white transition">
                        <Icon name="plus" className="w-4 h-4 group-open:hidden" />
                        <Icon name="minus" className="w-4 h-4 hidden group-open:block" />
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-[color:var(--muted)]">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-[color:var(--sand-50)] rounded-2xl p-6">
              <div className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Estimated budget</div>
              <div className="font-display text-3xl text-[color:var(--fern-900)] mt-1">{service.price}</div>
              <div className="text-xs text-[color:var(--muted)] mt-1">Indicative. Final quote after site visit.</div>
              <div className="mt-5 space-y-2 text-sm">
                {['Design visits (up to 4)','3D views','Material boards','Installation & QC','10-year warranty'].map((x) => (
                  <div key={x} className="flex items-center gap-2 text-[color:var(--ink)]">
                    <Icon name="check" className="w-4 h-4 text-[color:var(--fern-700)]" /> {x}
                  </div>
                ))}
              </div>
              <Link to="/book-consultation" className="btn-primary mt-6 py-3 rounded-md text-sm w-full flex items-center justify-center gap-2">
                Book consultation <Icon name="arrow" className="w-4 h-4" />
              </Link>
              <Link to="/budget-calculator" className="mt-3 block text-center text-sm text-[color:var(--fern-800)] font-medium">
                Estimate my budget →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
