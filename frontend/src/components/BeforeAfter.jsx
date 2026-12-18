import { useState, useRef } from 'react';
import Icon from './Icon.jsx';
import SectionHead from './SectionHead.jsx';
import RoomImg from './RoomImg.jsx';

export default function BeforeAfter() {
  const [pos, setPos] = useState(55);
  const wrapRef = useRef(null);

  const onDrag = (e) => {
    const r = wrapRef.current.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    setPos(Math.min(100, Math.max(0, (x / r.width) * 100)));
  };

  return (
    <section className="py-20 md:py-28 bg-[color:var(--sand-50)]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <SectionHead
          eyebrow="Before & After"
          title="Drag the slider. Watch the transformation."
          sub="Every project begins with a room photo. Every project ends with a space customers are proud of."
          align="center"
        />
        <div
          ref={wrapRef}
          className="ba-wrap mt-10 max-w-4xl mx-auto aspect-[16/10] select-none"
          onMouseMove={(e) => e.buttons === 1 && onDrag(e)}
          onTouchMove={onDrag}
        >
          <div className="absolute inset-0"><RoomImg palette={['#dcd4c0', '#8a7f6a', '#4a4234']} vibe="living" label="BEFORE" /></div>
          <div className="ba-after" style={{ width: `${pos}%` }}>
            <div className="absolute inset-0" style={{ width: `${100 / (pos / 100 || 0.01)}%` }}>
              <RoomImg palette={['#efe2c9', '#4b5d4f', '#2a3a2b']} vibe="living" label="AFTER" />
            </div>
          </div>
          <div className="ba-slider" style={{ left: `${pos}%` }}>
            <div className="ba-handle">
              <Icon name="chevLeft" className="w-3 h-3" />
              <Icon name="chevRight" className="w-3 h-3" />
            </div>
          </div>
          <div className="absolute top-3 left-3 bg-black/50 text-white text-[10px] uppercase tracking-widest px-2 py-1 rounded">Before</div>
          <div className="absolute top-3 right-3 bg-[color:var(--fern-900)] text-white text-[10px] uppercase tracking-widest px-2 py-1 rounded">After</div>
        </div>
      </div>
    </section>
  );
}
