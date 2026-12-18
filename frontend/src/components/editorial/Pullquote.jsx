export default function Pullquote() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-[900px] mx-auto px-5 md:px-10 text-center">
        <div className="font-display text-[color:var(--muted)] text-3xl mb-6">"</div>
        <p className="font-display font-light italic text-[26px] leading-[1.35] md:text-[42px] md:leading-[1.25] tracking-[-.01em]">
          They turned our two-bedroom into something out of a magazine. Design-to-install in forty-two days, with no chaos and not one surprise.
        </p>
        <div className="mt-8 md:mt-10 flex items-center justify-center gap-4 text-[12.5px] tracking-[.15em] uppercase text-[color:var(--muted)]">
          <span className="w-8 h-px bg-[color:var(--muted)]"/>
          <span>Ananya Mehra, Bangalore</span>
          <span className="w-8 h-px bg-[color:var(--muted)]"/>
        </div>
      </div>
    </section>
  );
}
