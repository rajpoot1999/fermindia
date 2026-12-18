import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[color:var(--paper)] border-t border-[color:var(--line)] z-30"
         style={{paddingBottom: 'env(safe-area-inset-bottom)'}}>
      <div className="grid grid-cols-2 divide-x divide-[color:var(--line)]">
        <a href="tel:+918045678900" className="py-4 flex flex-col items-center justify-center gap-1 text-[11px] tracking-[.15em] uppercase">
          <Icon name="phone" className="w-4 h-4"/>
          Call Studio
        </a>
        <Link to="/book-consultation" className="py-4 flex flex-col items-center justify-center gap-1 text-[11px] tracking-[.15em] uppercase bg-[color:var(--ink)] text-[color:var(--paper)]">
          <Icon name="calendar" className="w-4 h-4"/>
          Begin
        </Link>
      </div>
    </div>
  );
}
