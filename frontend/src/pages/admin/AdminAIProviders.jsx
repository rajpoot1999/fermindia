import { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import Icon from '../../components/Icon.jsx';

/* ---------- Mock state ---------- */
const initialProviders = [
  {
    id:'openai',
    name:'OpenAI',
    logo:'🤖',
    capabilities:['chat','vision','image-gen','embedding'],
    models:['gpt-5-pro','gpt-5','gpt-4o','gpt-4o-mini','dall-e-3'],
    enabled:true,
    connected:true,
    apiKey:'sk-proj-••••••••••••••••AcXt',
    endpoint:'https://api.openai.com/v1',
    defaultModel:'gpt-5',
    monthCost:24812,
    monthCalls:12488,
    lastTested:'2 hr ago',
    priority:1,
  },
  {
    id:'anthropic',
    name:'Anthropic Claude',
    logo:'🧠',
    capabilities:['chat','vision','long-context'],
    models:['claude-opus-5-5','claude-sonnet-5-5','claude-haiku-5-5','claude-opus-4-7'],
    enabled:true,
    connected:true,
    apiKey:'sk-ant-••••••••••••••••hK92',
    endpoint:'https://api.anthropic.com/v1',
    defaultModel:'claude-sonnet-5-5',
    monthCost:18420,
    monthCalls:4842,
    lastTested:'1 hr ago',
    priority:2,
  },
  {
    id:'google',
    name:'Google Gemini',
    logo:'✨',
    capabilities:['chat','vision','long-context'],
    models:['gemini-2.5-pro','gemini-2.5-flash','gemini-2.0-pro'],
    enabled:false,
    connected:false,
    apiKey:'',
    endpoint:'https://generativelanguage.googleapis.com/v1',
    defaultModel:'gemini-2.5-pro',
    monthCost:0,
    monthCalls:0,
    lastTested:'Never',
    priority:3,
  },
  {
    id:'replicate',
    name:'Replicate',
    logo:'🎨',
    capabilities:['image-gen','image-edit','inpainting'],
    models:['flux-1.1-pro','sdxl','ideogram-v3','runway-gen-3'],
    enabled:true,
    connected:true,
    apiKey:'r8_••••••••••••••••PqX4',
    endpoint:'https://api.replicate.com/v1',
    defaultModel:'flux-1.1-pro',
    monthCost:12604,
    monthCalls:1942,
    lastTested:'4 hr ago',
    priority:1,
  },
  {
    id:'stability',
    name:'Stability AI',
    logo:'🖼️',
    capabilities:['image-gen','image-edit','upscale'],
    models:['sd-3.5-large','sd-3.5-medium','stable-image-ultra'],
    enabled:false,
    connected:false,
    apiKey:'',
    endpoint:'https://api.stability.ai/v2beta',
    defaultModel:'sd-3.5-large',
    monthCost:0,
    monthCalls:0,
    lastTested:'Never',
    priority:4,
  },
  {
    id:'openrouter',
    name:'OpenRouter',
    logo:'🔀',
    capabilities:['chat','vision','router'],
    models:['auto','gpt-5','claude-opus-5-5','llama-4-405b','deepseek-v4'],
    enabled:false,
    connected:false,
    apiKey:'',
    endpoint:'https://openrouter.ai/api/v1',
    defaultModel:'auto',
    monthCost:0,
    monthCalls:0,
    lastTested:'Never',
    priority:5,
  },
  {
    id:'custom',
    name:'Self-hosted (Ollama)',
    logo:'🏠',
    capabilities:['chat','vision'],
    models:['llama-4-70b','qwen-3-72b','mistral-large-3'],
    enabled:false,
    connected:false,
    apiKey:'',
    endpoint:'http://ai-server.fern.local:11434',
    defaultModel:'llama-4-70b',
    monthCost:0,
    monthCalls:0,
    lastTested:'Never',
    priority:6,
  },
];

/* ---------- Feature → provider routing ---------- */
const initialRouting = [
  { feature:'AI Interior Assistant',  type:'chat',       primary:'anthropic', fallback:'openai',    model:'claude-sonnet-5-5' },
  { feature:'AI Room Problem Solver', type:'chat+vision',primary:'anthropic', fallback:'openai',    model:'claude-opus-5-5' },
  { feature:'AI Maintenance Assistant',type:'chat',      primary:'openai',    fallback:'anthropic', model:'gpt-5' },
  { feature:'AI Room Makeover',       type:'image-gen',  primary:'replicate', fallback:'stability', model:'flux-1.1-pro' },
  { feature:'Virtual Furniture Try-On',type:'image-edit',primary:'replicate', fallback:'stability', model:'sdxl' },
  { feature:'AI Design-to-Buy (vision)',type:'vision',   primary:'openai',    fallback:'anthropic', model:'gpt-5' },
  { feature:'AI Style DNA',           type:'embedding',  primary:'openai',    fallback:null,        model:'text-embedding-3-large' },
  { feature:'Smart Budget Optimizer', type:'chat',       primary:'anthropic', fallback:'openai',    model:'claude-haiku-5-5' },
];

const capColor = {
  'chat':          'bg-blue-100 text-blue-800',
  'vision':        'bg-purple-100 text-purple-800',
  'image-gen':     'bg-pink-100 text-pink-800',
  'image-edit':    'bg-pink-100 text-pink-800',
  'inpainting':    'bg-pink-100 text-pink-800',
  'embedding':     'bg-amber-100 text-amber-800',
  'long-context':  'bg-teal-100 text-teal-800',
  'router':        'bg-neutral-100 text-neutral-700',
  'upscale':       'bg-pink-100 text-pink-800',
  'chat+vision':   'bg-indigo-100 text-indigo-800',
};

export default function AdminAIProviders() {
  const [providers, setProviders] = useState(initialProviders);
  const [routing, setRouting] = useState(initialRouting);
  const [tab, setTab] = useState('providers');
  const [showAddKey, setShowAddKey] = useState(null);

  const toggleProvider = (id) =>
    setProviders(providers.map(p => p.id === id ? { ...p, enabled: !p.enabled } : p));

  const updateRouting = (feature, field, value) =>
    setRouting(routing.map(r => r.feature === feature ? { ...r, [field]: value } : r));

  const enabledCount = providers.filter(p => p.enabled).length;
  const connectedCount = providers.filter(p => p.connected).length;

  return (
    <>
      <AdminPageHead
        title="AI Providers & Routing"
        sub="Jitne bhi AI providers chahiye configure karo — OpenAI, Claude, Gemini, Replicate, self-hosted. Har feature ke liye alag provider choose kar sakte ho. Keys env-encrypted."
        actions={
          <>
            <Link to="/admin/ai" className="px-4 py-2 border border-neutral-200 rounded-md text-sm flex items-center gap-2 bg-white">
              <Icon name="chevLeft" className="w-4 h-4" /> AI Dashboard
            </Link>
            <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="plus" className="w-4 h-4" /> Add provider
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Enabled providers"  value={`${enabledCount} / ${providers.length}`} icon="spark"/>
        <StatCard label="Connected"          value={connectedCount} delta="All healthy" icon="check"/>
        <StatCard label="Monthly spend"      value="₹55.8k" delta="Budget: ₹1L" icon="rupee"/>
        <StatCard label="Features routed"    value={routing.length} icon="layers"/>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5 border-b border-neutral-200 overflow-x-auto scroll-x">
        {[
          {k:'providers', l:'Providers'},
          {k:'routing',   l:'Feature routing'},
          {k:'limits',    l:'Rate limits & quotas'},
          {k:'logs',      l:'Request logs'},
        ].map(t=>(
          <button
            key={t.k}
            onClick={()=>setTab(t.k)}
            className={`px-4 py-3 text-sm border-b-2 -mb-px whitespace-nowrap ${tab===t.k?'border-[color:var(--fern-800)] text-[color:var(--fern-800)] font-medium':'border-transparent text-[color:var(--muted)]'}`}
          >
            {t.l}
          </button>
        ))}
      </div>

      {/* --------- Providers tab --------- */}
      {tab === 'providers' && (
        <div className="space-y-4">
          {providers.map(p => (
            <div key={p.id} className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
              <div className="p-5 flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-[color:var(--sand-50)] flex items-center justify-center text-3xl flex-shrink-0">{p.logo}</div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="font-display text-xl text-[color:var(--fern-900)]">{p.name}</div>
                    {p.connected ? (
                      <StatusBadge status="Active"/>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest px-2 py-0.5 rounded bg-neutral-100 text-neutral-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60"/>
                        Not configured
                      </span>
                    )}
                    {p.enabled && !p.connected && <StatusBadge status="Pending"/>}
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.capabilities.map(c => (
                      <span key={c} className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${capColor[c] || 'bg-neutral-100'}`}>{c}</span>
                    ))}
                  </div>

                  <div className="mt-3 text-sm text-[color:var(--muted)]">
                    <span className="font-mono text-xs">{p.endpoint}</span>
                  </div>

                  {/* Config row */}
                  <div className="mt-4 grid md:grid-cols-[1fr_1fr_auto] gap-3 items-end">
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-[color:var(--muted)] font-medium">API key</label>
                      <div className="mt-1 flex gap-2">
                        <input
                          type={showAddKey === p.id ? 'text' : 'password'}
                          placeholder={p.apiKey ? '' : 'Enter API key…'}
                          defaultValue={p.apiKey}
                          className="flex-1 px-3 py-2 border border-neutral-200 rounded-md text-sm font-mono bg-white focus:outline-none focus:border-[color:var(--fern-700)]"
                        />
                        <button
                          onClick={()=>setShowAddKey(showAddKey===p.id?null:p.id)}
                          className="px-3 border border-neutral-200 rounded-md text-xs"
                          type="button"
                        >
                          {showAddKey === p.id ? 'Hide' : 'Show'}
                        </button>
                      </div>
                      <div className="text-[10px] text-[color:var(--muted)] mt-1">Stored encrypted in Laravel .env / vault</div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-[color:var(--muted)] font-medium">Default model</label>
                      <select defaultValue={p.defaultModel} className="mt-1 w-full px-3 py-2 border border-neutral-200 rounded-md text-sm bg-white">
                        {p.models.map(m=><option key={m}>{m}</option>)}
                      </select>
                    </div>

                    <div className="flex gap-2">
                      <button className="px-4 py-2 border border-neutral-200 rounded-md text-sm whitespace-nowrap">Test</button>
                      <button className="btn-primary px-4 py-2 rounded-md text-sm whitespace-nowrap">Save</button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 flex-shrink-0">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={p.enabled}
                      onChange={()=>toggleProvider(p.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-neutral-200 rounded-full peer peer-checked:bg-[color:var(--fern-800)] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"/>
                  </label>
                  <div className="text-[10px] text-[color:var(--muted)]">Priority: {p.priority}</div>
                </div>
              </div>

              {/* Footer stats */}
              {p.connected && (
                <div className="border-t border-neutral-100 bg-[color:var(--sand-50)] px-5 py-3 flex items-center justify-between text-xs flex-wrap gap-3">
                  <div className="flex items-center gap-5">
                    <div><span className="text-[color:var(--muted)]">Calls (30d):</span> <span className="font-medium ml-1">{p.monthCalls.toLocaleString('en-IN')}</span></div>
                    <div><span className="text-[color:var(--muted)]">Cost (30d):</span> <span className="font-medium ml-1 text-[color:var(--fern-800)]">₹{p.monthCost.toLocaleString('en-IN')}</span></div>
                    <div><span className="text-[color:var(--muted)]">Last tested:</span> <span className="font-medium ml-1">{p.lastTested}</span></div>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-[color:var(--fern-800)] font-medium">Logs</button>
                    <span className="text-neutral-300">|</span>
                    <button className="text-[color:var(--fern-800)] font-medium">Usage history</button>
                    <span className="text-neutral-300">|</span>
                    <button className="text-red-600 font-medium">Revoke key</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* --------- Feature routing tab --------- */}
      {tab === 'routing' && (
        <>
          <div className="bg-[color:var(--fern-50)] border border-[color:var(--fern-100)] rounded-lg p-4 mb-4 flex items-start gap-3">
            <Icon name="spark" className="w-5 h-5 text-[color:var(--fern-800)] flex-shrink-0 mt-0.5"/>
            <div className="text-sm">
              <div className="font-medium text-[color:var(--fern-900)]">Feature-level routing</div>
              <div className="text-[color:var(--muted)] mt-0.5">
                Har AI feature alag provider se chala sakte ho. Agar primary fail ho jaaye, fallback automatically use hoga. Model change karne par code deploy nahi karna — settings yahin se update honge.
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[800px]">
                <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Feature</th>
                    <th className="px-4 py-3 text-left font-medium">Type</th>
                    <th className="px-4 py-3 text-left font-medium">Primary provider</th>
                    <th className="px-4 py-3 text-left font-medium">Model</th>
                    <th className="px-4 py-3 text-left font-medium">Fallback</th>
                    <th className="px-4 py-3 text-left font-medium">Status</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {routing.map(r=>{
                    const primaryProvider = providers.find(p => p.id === r.primary);
                    const fallbackProvider = providers.find(p => p.id === r.fallback);
                    const working = primaryProvider?.enabled && primaryProvider?.connected;
                    return (
                      <tr key={r.feature} className="hover:bg-neutral-50">
                        <td className="px-4 py-3 font-medium">{r.feature}</td>
                        <td className="px-4 py-3">
                          <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${capColor[r.type] || 'bg-neutral-100'}`}>{r.type}</span>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={r.primary}
                            onChange={(e)=>updateRouting(r.feature,'primary',e.target.value)}
                            className="px-2 py-1.5 border border-neutral-200 rounded text-sm bg-white"
                          >
                            {providers.map(p => (
                              <option key={p.id} value={p.id} disabled={!p.enabled}>
                                {p.logo} {p.name} {!p.enabled && '(disabled)'}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={r.model}
                            onChange={(e)=>updateRouting(r.feature,'model',e.target.value)}
                            className="px-2 py-1.5 border border-neutral-200 rounded text-sm bg-white font-mono text-xs"
                          >
                            {primaryProvider?.models.map(m => <option key={m}>{m}</option>)}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={r.fallback || ''}
                            onChange={(e)=>updateRouting(r.feature,'fallback',e.target.value||null)}
                            className="px-2 py-1.5 border border-neutral-200 rounded text-sm bg-white"
                          >
                            <option value="">— None —</option>
                            {providers.filter(p => p.id !== r.primary).map(p => (
                              <option key={p.id} value={p.id} disabled={!p.enabled}>
                                {p.logo} {p.name}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-4 py-3">
                          {working ? <StatusBadge status="Active"/> : <StatusBadge status="Open"/>}
                        </td>
                        <td className="px-4 py-3">
                          <button className="text-xs text-[color:var(--fern-800)] font-medium">Test</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* How it works */}
          <div className="mt-6 bg-white rounded-xl border border-neutral-200 p-6">
            <div className="font-display text-lg mb-3">Backend logic — how routing works</div>
            <div className="text-sm text-[color:var(--muted)] space-y-2">
              <p>Laravel backend mein <code className="bg-neutral-100 px-1.5 py-0.5 rounded font-mono text-xs">AIService</code> interface hai. Har provider (OpenAI, Claude, etc.) ek adapter class implement karta hai. Kisi bhi feature ka endpoint call hota hai to flow ye hai:</p>
              <ol className="list-decimal pl-5 space-y-1.5 mt-3">
                <li>Feature ka routing config load (yeh page jo configure karta hai)</li>
                <li>Primary provider check — enabled & connected?</li>
                <li>Request forward — selected model ke saath</li>
                <li>Error aaye to fallback provider try</li>
                <li>Response + cost log ho jaata hai database mein</li>
                <li>Jab budget limit cross ho to feature auto-disable, admin ko email</li>
              </ol>
              <p className="mt-3">Code change bina kiye, provider ya model badal sakte ho. Naya provider add karna hai? Ek adapter file add karo (~50 lines), rest sab config-driven hai.</p>
            </div>
          </div>
        </>
      )}

      {/* --------- Rate limits tab --------- */}
      {tab === 'limits' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-neutral-200 p-6">
            <h3 className="font-display text-lg mb-4">Global limits</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <label className="block">
                <span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Monthly budget cap</span>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="text-[color:var(--muted)]">₹</span>
                  <input defaultValue="100000" className="flex-1 px-3 py-2 border border-neutral-200 rounded-md text-sm"/>
                </div>
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Per-user daily cap</span>
                <input defaultValue="20 requests" className="mt-1.5 w-full px-3 py-2 border border-neutral-200 rounded-md text-sm"/>
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Per-user monthly cap</span>
                <input defaultValue="100 requests" className="mt-1.5 w-full px-3 py-2 border border-neutral-200 rounded-md text-sm"/>
              </label>
              <label className="flex items-center justify-between py-2 sm:col-span-3 border-t border-neutral-100 pt-3">
                <div>
                  <div className="text-sm font-medium">Auto-pause when budget hits 95%</div>
                  <div className="text-xs text-[color:var(--muted)]">All AI features disabled until manually re-enabled or next billing cycle</div>
                </div>
                <input type="checkbox" defaultChecked className="accent-[color:var(--fern-800)] w-5 h-5"/>
              </label>
              <label className="flex items-center justify-between py-2 sm:col-span-3 border-t border-neutral-100 pt-3">
                <div>
                  <div className="text-sm font-medium">Smart routing — pick cheapest provider that meets quality bar</div>
                  <div className="text-xs text-[color:var(--muted)]">Overrides manual feature routing when enabled</div>
                </div>
                <input type="checkbox" className="accent-[color:var(--fern-800)] w-5 h-5"/>
              </label>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
            <div className="p-5 border-b border-neutral-100 font-display text-lg">Per-provider limits</div>
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Provider</th>
                  <th className="px-4 py-3 text-left font-medium">Monthly cap (₹)</th>
                  <th className="px-4 py-3 text-left font-medium">Used</th>
                  <th className="px-4 py-3 text-left font-medium">Rate limit (RPM)</th>
                  <th className="px-4 py-3 text-left font-medium">Alert at</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {providers.filter(p => p.enabled).map(p => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-medium">{p.logo} {p.name}</td>
                    <td className="px-4 py-3"><input defaultValue={p.id==='openai'?'40000':p.id==='anthropic'?'30000':'20000'} className="w-24 px-2 py-1 border border-neutral-200 rounded text-sm"/></td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">₹{p.monthCost.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3"><input defaultValue="500" className="w-20 px-2 py-1 border border-neutral-200 rounded text-sm"/></td>
                    <td className="px-4 py-3"><input defaultValue="80%" className="w-16 px-2 py-1 border border-neutral-200 rounded text-sm"/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --------- Logs tab --------- */}
      {tab === 'logs' && (
        <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <div className="p-4 flex items-center justify-between border-b border-neutral-100">
            <div className="font-display text-lg">Recent requests</div>
            <div className="flex gap-2">
              {['All','Successful','Failed','Fallback used'].map(t=>(
                <button key={t} className={`px-3 py-1.5 text-xs rounded-full ${t==='All'?'bg-[color:var(--fern-800)] text-white':'bg-neutral-100'}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[800px]">
              <thead className="bg-neutral-50 text-xs uppercase tracking-widest text-[color:var(--muted)]">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Time</th>
                  <th className="px-4 py-3 text-left font-medium">Feature</th>
                  <th className="px-4 py-3 text-left font-medium">Provider</th>
                  <th className="px-4 py-3 text-left font-medium">Model</th>
                  <th className="px-4 py-3 text-left font-medium">User</th>
                  <th className="px-4 py-3 text-left font-medium">Latency</th>
                  <th className="px-4 py-3 text-left font-medium">Tokens</th>
                  <th className="px-4 py-3 text-left font-medium">Cost</th>
                  <th className="px-4 py-3 text-left font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {[
                  {t:'12:42:08', f:'AI Interior Assistant',  p:'anthropic', m:'claude-sonnet-5-5', u:'ananya@…',   lat:'1.8s', tok:'842',   cost:'₹2.4', s:'Active'},
                  {t:'12:41:52', f:'AI Room Makeover',       p:'replicate', m:'flux-1.1-pro',      u:'rohit@…',    lat:'8.2s', tok:'—',     cost:'₹12',  s:'Active'},
                  {t:'12:41:33', f:'AI Design-to-Buy',       p:'openai',    m:'gpt-5',              u:'devika@…',   lat:'2.4s', tok:'1,248', cost:'₹4.8', s:'Active'},
                  {t:'12:40:18', f:'AI Interior Assistant',  p:'openai',    m:'gpt-5',              u:'kabir@…',    lat:'2.1s', tok:'962',   cost:'₹3.6', s:'Pending'},
                  {t:'12:39:44', f:'Virtual Try-On',         p:'replicate', m:'sdxl',               u:'meera@…',    lat:'6.4s', tok:'—',     cost:'₹8',   s:'Active'},
                  {t:'12:38:21', f:'Smart Budget Optimizer', p:'anthropic', m:'claude-haiku-5-5',   u:'siddharth@…',lat:'0.9s', tok:'312',   cost:'₹0.6', s:'Active'},
                ].map((l,i)=>(
                  <tr key={i} className="hover:bg-neutral-50">
                    <td className="px-4 py-3 font-mono text-xs text-[color:var(--muted)]">{l.t}</td>
                    <td className="px-4 py-3">{l.f}</td>
                    <td className="px-4 py-3">{providers.find(p=>p.id===l.p)?.logo} {l.p}</td>
                    <td className="px-4 py-3 font-mono text-xs">{l.m}</td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">{l.u}</td>
                    <td className="px-4 py-3">{l.lat}</td>
                    <td className="px-4 py-3 text-[color:var(--muted)]">{l.tok}</td>
                    <td className="px-4 py-3 font-medium">{l.cost}</td>
                    <td className="px-4 py-3"><StatusBadge status={l.s}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
