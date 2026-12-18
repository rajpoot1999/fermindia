export default function PressStrip() {
  const outlets = [
    { n:'AD India',      italic:false },
    { n:'Elle Decor',    italic:true },
    { n:'Vogue Living',  italic:false },
    { n:'House & Garden',italic:true },
    { n:'GQ India',      italic:false },
    { n:'Monocle',       italic:true },
    { n:'Wallpaper*',    italic:false },
    { n:'Design Pataki', italic:true },
  ];
  return (
    <>
      <section className="py-8 md:py-10">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="grid md:grid-cols-[180px_1fr] gap-6 md:gap-10 items-center">
            <div className="editorial-overline">As seen in</div>
            <div className="overflow-x-auto scroll-x -mx-5 md:mx-0">
              <div className="flex items-center gap-10 md:gap-16 px-5 md:px-0 text-[color:var(--muted)] whitespace-nowrap">
                {outlets.map(o => (
                  <span key={o.n} className={o.italic
                    ? 'font-display italic text-xl md:text-2xl font-light'
                    : 'tracking-[.2em] uppercase text-base'
                  }>{o.n}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="hairline"/>
    </>
  );
}
