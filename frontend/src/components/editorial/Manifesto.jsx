import { Link } from 'react-router-dom';

export default function Manifesto() {
  return (
    <section className="py-16 md:py-28">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid md:grid-cols-12 gap-8 md:gap-16">
          <div className="md:col-span-1 md:col-start-1">
            <div className="font-display font-light text-6xl md:text-7xl text-[color:var(--muted)] leading-none">01</div>
          </div>
          <div className="md:col-span-5 md:col-start-2">
            <div className="editorial-overline mb-5">The craft</div>
            <h2 className="font-display font-light text-[32px] leading-[1.1] md:text-[52px] md:leading-[1.05] tracking-[-.01em]">
              Each room begins with a <em className="italic">conversation.</em> Each piece, with a <em className="italic">drawing.</em>
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8 space-y-5 text-[15px] md:text-[15.5px] leading-[1.8] text-[color:var(--ink-2)]">
            <p className="first-letter:font-display first-letter:text-5xl first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:font-normal first-letter:leading-[.85]">
              We opened a factory before a storefront. We hired carpenters before copywriters. The order mattered. It still does.
            </p>
            <p>
              Every Fern piece is made in our own 90,000 sq ft workshop in Peenya. Every interior is drawn by the principal who takes your call. There is no middleman because there is no middle.
            </p>
            <p>
              <Link to="/about" className="link-line italic">Read our studio notes</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
