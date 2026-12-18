import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';

export default function Process() {
  const steps = [
    { n: '01', t: 'Enquiry & consultation', d: 'Online or at our studio — we understand your home, style, budget.' },
    { n: '02', t: 'Site measurement',        d: 'Our team visits and captures every dimension, down to the mm.' },
    { n: '03', t: 'Design & approval',       d: "3D views, material boards, final quotation — revisions till you're happy." },
    { n: '04', t: 'Factory manufacturing',   d: 'In-house factory builds modular furniture to spec. Live tracking in app.' },
    { n: '05', t: 'Site execution',          d: 'Civil, false ceiling, electrical, plumbing, painting — handled.' },
    { n: '06', t: 'Installation & handover', d: 'On-time install, QC walkthrough, warranty docs. Move in.' },
  ];

  return (
    <section className="py-20 md:py-28 bg-[color:var(--fern-50)]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHead
          eyebrow="How It Works"
          title="Six steps. One beautiful home."
          sub="From first chat to installation, every stage is tracked and shared with you — no guesswork, no surprises."
        />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div key={s.n} className="bg-white rounded-xl p-6 border border-[color:var(--fern-100)] relative">
              <div className="font-display text-4xl text-[color:var(--gold)]">{s.n}</div>
              <h3 className="font-display text-xl mt-3 text-[color:var(--fern-900)]">{s.t}</h3>
              <p className="text-sm text-[color:var(--muted)] mt-2">{s.d}</p>
              {i < steps.length - 1 && <Icon name="arrow" className="w-5 h-5 text-[color:var(--fern-700)] absolute top-6 right-6 opacity-60" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
