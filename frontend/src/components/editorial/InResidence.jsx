import { Link } from 'react-router-dom';
import RoomImg from '../RoomImg.jsx';

export default function InResidence() {
  return (
    <section className="bg-[color:var(--fern-900)] text-[color:var(--paper)] py-16 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-30"/>
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 relative">
        <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
          <div className="md:col-span-5 md:order-2">
            <div className="aspect-[4/5] overflow-hidden">
              <RoomImg palette={['#efe2c9', '#4b5d4f', '#2a3a2b']} vibe="living"/>
            </div>
          </div>
          <div className="md:col-span-7 md:order-1">
            <div className="editorial-overline text-[color:var(--paper)]/60 mb-4">In residence · No. 047</div>
            <h2 className="font-display font-light text-[36px] md:text-[64px] leading-[1.02] tracking-[-.01em]">
              The Belmondo <em>Residence</em>
            </h2>
            <p className="mt-5 md:mt-6 text-[color:var(--paper)]/70 text-[15px] md:text-[16.5px] leading-[1.8] max-w-lg">
              A four-bedroom apartment at Lodha Belmondo, Mumbai. Modern-classic, with warm oak joinery and a seagrass green palette. Designed by Ritu Khandelwal, delivered in 54 days.
            </p>

            <div className="mt-8 md:mt-10 grid grid-cols-4 gap-4 md:gap-8 max-w-md border-t border-[color:var(--paper)]/15 pt-6">
              <div><div className="editorial-overline text-[color:var(--paper)]/50">City</div><div className="font-display mt-1">Mumbai</div></div>
              <div><div className="editorial-overline text-[color:var(--paper)]/50">Type</div><div className="font-display mt-1">4 BHK</div></div>
              <div><div className="editorial-overline text-[color:var(--paper)]/50">Area</div><div className="font-display mt-1">2,400 ft²</div></div>
              <div><div className="editorial-overline text-[color:var(--paper)]/50">Build</div><div className="font-display mt-1">54 days</div></div>
            </div>

            <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-6">
              <Link to="/projects/2" className="btn-line-light">Walk the house</Link>
              <Link to="/shop" className="link-line text-[12.5px] tracking-[.15em] uppercase">Shop the pieces →</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
