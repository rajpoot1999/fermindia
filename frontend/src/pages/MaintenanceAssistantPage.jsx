import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';

const seedConversation = [
  { from:'ai', text:"Hello. I'm the Fern Maintenance Assistant. I can help with cleaning, small repairs, warranty guidance, and connecting you to our care team. What's going on with your furniture?" },
];

const presets = [
  "My sofa fabric has a stain",
  "Wardrobe shutter is misaligned",
  "How do I polish my dining table?",
  "There's a creak in my bed frame",
];

export default function MaintenanceAssistantPage() {
  const [msgs, setMsgs] = useState(seedConversation);
  const [val, setVal] = useState('');
  const [attached, setAttached] = useState(false);

  const send = (text) => {
    const q = text || val;
    if (!q.trim()) return;
    setMsgs(m => [...m, { from:'me', text: q, image: attached }]);
    setVal('');
    setAttached(false);
    setTimeout(() => {
      setMsgs(m => [...m, {
        from:'ai',
        text:"Thanks for describing the issue. For most fabric stains, a damp microfibre cloth with gentle soap removes it — blot gently, never rub. If the stain persists or has set in, I can escalate this to our service team who will send a care kit or schedule a visit under your warranty.",
        actions:[
          { label:'See full care guide',      type:'ghost' },
          { label:'Escalate to human expert', type:'solid' },
        ],
      }]);
    }, 700);
  };

  return (
    <>
      <section className="py-12 md:py-16">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">
          <div className="editorial-overline mb-4">Feature · AI care</div>
          <h1 className="font-display font-light text-[40px] md:text-[72px] leading-[1] tracking-[-.02em] max-w-4xl">
            Care &amp; repair, <em>on tap.</em>
          </h1>
          <p className="mt-6 text-[color:var(--ink-2)] max-w-xl leading-[1.75]">
            Send a photo and a short description. Our AI gives you the manufacturer-approved first-aid. If it looks serious — structural, warranty, electrical — we escalate to a human care specialist.
          </p>
        </div>
      </section>

      <div className="hairline"/>

      <section className="py-10 md:py-16">
        <div className="max-w-[1000px] mx-auto px-5 md:px-10 grid lg:grid-cols-[1fr_280px] gap-8">
          <div>
            {/* Chat */}
            <div className="border border-[color:var(--line)] bg-[color:var(--paper-2)]">
              <div className="p-4 border-b border-[color:var(--line)] flex items-center gap-3 bg-[color:var(--paper)]">
                <div className="w-9 h-9 rounded-full bg-[color:var(--fern-800)] text-[color:var(--paper)] flex items-center justify-center">
                  <Icon name="spark" className="w-4 h-4"/>
                </div>
                <div>
                  <div className="font-medium text-sm">Fern Care AI</div>
                  <div className="text-[10px] text-[color:var(--muted)] flex items-center gap-1 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"/>Online · ~1 min avg response
                  </div>
                </div>
              </div>

              <div className="p-5 md:p-7 space-y-5 min-h-[400px] max-h-[520px] overflow-y-auto">
                {msgs.map((m, i) => (
                  <div key={i} className={`flex gap-3 ${m.from==='me'?'flex-row-reverse':''}`}>
                    <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-medium ${
                      m.from==='me' ? 'bg-[color:var(--ink)] text-[color:var(--paper)]' : 'bg-[color:var(--fern-800)] text-[color:var(--paper)]'
                    }`}>
                      {m.from==='me' ? 'A' : <Icon name="spark" className="w-3 h-3"/>}
                    </div>
                    <div className={`max-w-[80%] ${m.from==='me'?'items-end':''}`}>
                      {m.image && (
                        <div className="mb-2 w-40 h-32 bg-[color:var(--paper)] border border-[color:var(--line)] flex items-center justify-center">
                          <Icon name="camera" className="w-6 h-6 text-[color:var(--muted)]"/>
                        </div>
                      )}
                      <div className={`text-[14.5px] leading-[1.6] ${m.from==='me'?'text-[color:var(--ink)]':'text-[color:var(--ink)] font-display font-light'}`}>
                        {m.text}
                      </div>
                      {m.actions && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {m.actions.map(a => (
                            <button key={a.label} className={a.type==='solid'?'btn-solid text-[11px] px-4 py-2.5':'btn-line text-[11px] px-4 py-2.5'}>
                              {a.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-[color:var(--line)] bg-[color:var(--paper)]">
                {attached && (
                  <div className="mb-2 flex items-center gap-2 p-2 bg-[color:var(--paper-2)] text-xs">
                    <Icon name="camera" className="w-3 h-3"/>
                    photo_01.jpg
                    <button onClick={()=>setAttached(false)} className="ml-auto text-[color:var(--muted)]"><Icon name="close" className="w-3 h-3"/></button>
                  </div>
                )}
                <div className="flex gap-2">
                  <button onClick={()=>setAttached(true)} className="border border-[color:var(--line)] p-2.5" aria-label="Attach photo">
                    <Icon name="camera" className="w-4 h-4"/>
                  </button>
                  <input value={val} onChange={e=>setVal(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()}
                    placeholder="Describe the issue…"
                    className="flex-1 px-3 py-2.5 border border-[color:var(--line)] bg-transparent text-sm focus:outline-none focus:border-[color:var(--ink)]"/>
                  <button onClick={()=>send()} className="btn-solid px-4 py-2.5"><Icon name="arrow" className="w-4 h-4"/></button>
                </div>
                <div className="text-[10px] text-[color:var(--muted)] mt-2">
                  AI guidance is preliminary. Structural, electrical and warranty issues are routed to a specialist.
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div>
              <div className="editorial-overline mb-3">Common issues</div>
              <div className="space-y-2">
                {presets.map(p=>(
                  <button key={p} onClick={()=>send(p)} className="block w-full text-left p-3 border border-[color:var(--line)] text-sm hover:border-[color:var(--ink)] hover:bg-[color:var(--paper-2)]">
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="editorial-overline mb-3">Prefer a person?</div>
              <Link to="/account/lifetime" className="link-line text-sm block mt-2">File a service request →</Link>
              <a href="tel:+918045678900" className="link-line text-sm block mt-2">Call the care team →</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
