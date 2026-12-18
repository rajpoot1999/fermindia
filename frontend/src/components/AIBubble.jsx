import { useState } from 'react';
import Icon from './Icon.jsx';

export default function AIBubble() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { from: 'ai', text: "Hi! I'm Fern AI. Ask me about styles, products or budgets — I'll suggest matching Fern furniture." },
  ]);
  const [v, setV] = useState('');

  const send = () => {
    if (!v.trim()) return;
    const q = v;
    setMsgs((m) => [...m, { from: 'me', text: q }]);
    setV('');
    setTimeout(() => {
      setMsgs((m) => [...m, { from: 'ai', text: "Great question. Based on that, I'd suggest starting with our Astor 3-seater and a muted sage palette — want to see 3 room concepts?" }]);
    }, 700);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[color:var(--fern-800)] text-white shadow-2xl flex items-center justify-center hover:bg-[color:var(--fern-700)]"
      >
        {open ? <Icon name="close" /> : <Icon name="spark" />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-[90vw] max-w-sm bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
          <div className="bg-[color:var(--fern-900)] text-white px-4 py-3 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[color:var(--gold)] flex items-center justify-center">
              <Icon name="spark" className="w-4 h-4 text-[color:var(--fern-900)]" />
            </div>
            <div>
              <div className="font-medium text-sm">Fern AI Assistant</div>
              <div className="text-[10px] text-white/60 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />Online
              </div>
            </div>
          </div>
          <div className="h-72 overflow-y-auto p-4 space-y-3 bg-[color:var(--sand-50)]">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : ''}`}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${m.from === 'me' ? 'bg-[color:var(--fern-800)] text-white' : 'bg-white border border-neutral-100'}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-neutral-100 flex gap-2">
            <input
              value={v}
              onChange={(e) => setV(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Ask about sofas, colours, budgets…"
              className="flex-1 px-3 py-2.5 border border-neutral-200 rounded-md text-sm focus:outline-none"
            />
            <button onClick={send} className="bg-[color:var(--fern-800)] text-white px-3 rounded-md">
              <Icon name="arrow" className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
