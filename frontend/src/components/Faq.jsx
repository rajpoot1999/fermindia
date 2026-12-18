import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import { FAQS } from '../data/content.js';

export default function Faq() {
  return (
    <section className="py-20 md:py-28 bg-[color:var(--sand-50)]">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <SectionHead eyebrow="Questions?" title="The honest answers." align="center" />
        <div className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200">
          {FAQS.map((f, i) => (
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
    </section>
  );
}
