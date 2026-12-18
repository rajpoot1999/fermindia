import { Link } from 'react-router-dom';
import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import { LineChart } from '../../components/admin/BarChart.jsx';
import Icon from '../../components/Icon.jsx';

const aiFeatures = [
  { t:'AI Room Makeover',       on:true,  calls:4842, cost:'₹18,420' },
  { t:'Virtual Furniture Try-On',on:true, calls:2104, cost:'₹8,206'  },
  { t:'AI Interior Assistant',  on:true,  calls:12488,cost:'₹24,812' },
  { t:'AI Design-to-Buy',       on:true,  calls:1942, cost:'₹12,604' },
  { t:'AI Style DNA',           on:false, calls:0,    cost:'₹0'      },
  { t:'Smart Room Budget Optimizer',on:true,calls:842,cost:'₹2,146'  },
  { t:'AI Room Problem Solver', on:true,  calls:384,  cost:'₹1,920'  },
  { t:'AI Maintenance Assistant',on:true, calls:1248, cost:'₹3,744'  },
];

export default function AdminAI() {
  return (
    <>
      <AdminPageHead
        title="AI management"
        sub="Toggle features, monitor usage, set rate limits, moderate content."
        actions={
          <>
            <button className="px-4 py-2 border border-neutral-200 rounded-md text-sm flex items-center gap-2 bg-white">
              <Icon name="shield" className="w-4 h-4"/> Content moderation
            </button>
            <Link to="/admin/ai-providers" className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="spark" className="w-4 h-4"/> Providers & routing
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="AI calls today"   value="4,284"  delta="+12%" icon="spark"/>
        <StatCard label="MTD cost"         value="₹71,852" delta="under budget" icon="rupee"/>
        <StatCard label="Avg response"     value="2.4s"   delta="−0.3s" icon="arrow"/>
        <StatCard label="Failure rate"     value="0.6%"   delta="stable" icon="shield"/>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-neutral-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-display text-lg">Usage trend</div>
              <div className="text-xs text-[color:var(--muted)]">AI calls per day, last 30 days</div>
            </div>
          </div>
          <LineChart data={[2800,3100,2900,3400,3800,3600,4200,4100,3900,4400,4800,4600,5200,4842,5100,5400,5000,5600,5800,5400,6000,6200,5800,6400,6600,6800,6200,6800,7000,7200]} height={200}/>
        </div>
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="font-display text-lg">Cost this month</div>
          <div className="font-display text-4xl text-[color:var(--fern-900)] mt-3">₹71,852</div>
          <div className="text-xs text-[color:var(--muted)] mt-1">Budget: ₹1,00,000 · 72% used</div>
          <div className="mt-3 w-full h-2 bg-neutral-100 rounded-full">
            <div className="h-full bg-[color:var(--fern-700)] rounded-full" style={{width:'72%'}}/>
          </div>
          <div className="mt-5 space-y-2 text-sm">
            {[['Interior Assistant','₹24,812'],['AI Makeover','₹18,420'],['Design-to-Buy','₹12,604'],['Other','₹16,016']].map(([l,v])=>(
              <div key={l} className="flex justify-between">
                <span className="text-[color:var(--muted)]">{l}</span>
                <span className="font-medium">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="p-4 border-b border-neutral-100 font-display text-lg">AI features</div>
        <div className="divide-y divide-neutral-100">
          {aiFeatures.map(f=>(
            <div key={f.t} className="p-4 flex items-center justify-between hover:bg-neutral-50">
              <div className="flex items-center gap-4">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={f.on} className="sr-only peer"/>
                  <div className="w-11 h-6 bg-neutral-200 rounded-full peer peer-checked:bg-[color:var(--fern-800)] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"/>
                </label>
                <div>
                  <div className="font-medium">{f.t}</div>
                  <div className="text-xs text-[color:var(--muted)]">{f.calls.toLocaleString('en-IN')} calls this month · {f.cost} cost</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="text-xs text-[color:var(--fern-800)] font-medium">Configure</button>
                <button className="text-xs text-[color:var(--muted)] hover:text-[color:var(--fern-800)]">Logs</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
