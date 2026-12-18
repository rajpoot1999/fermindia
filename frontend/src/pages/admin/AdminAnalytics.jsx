import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import BarChart, { LineChart, DonutChart } from '../../components/admin/BarChart.jsx';

export default function AdminAnalytics() {
  return (
    <>
      <AdminPageHead
        title="Analytics"
        sub="Website, commerce, project and operational performance."
        actions={
          <select className="px-3 py-2 border border-neutral-200 rounded-md text-sm bg-white">
            <option>Last 30 days</option><option>This quarter</option><option>YTD</option>
          </select>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Unique visitors" value="1.42L" delta="+18%" icon="user"/>
        <StatCard label="Page views"      value="6.84L" delta="+22%" icon="layers"/>
        <StatCard label="Bounce rate"     value="38%"   delta="−3%"  trend="down" icon="arrow"/>
        <StatCard label="Session length"  value="4m 12s" delta="+22s" icon="calendar"/>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="font-display text-lg mb-4">Traffic trend</div>
          <LineChart data={[2800,3200,3100,3600,3800,4100,4500,4300,4800,5200,5000,5400,5800,5600,6000,6400,6200,6600,7000,6800,7200,7400,7600,7800,8000,8200,7800,8400,8600,8800]} height={200}/>
        </div>
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="font-display text-lg mb-4">Top pages</div>
          <div className="space-y-3">
            {[
              ['Homepage',           '142,482', 100],
              ['/shop',              '84,206',  59],
              ['/projects',          '48,124',  34],
              ['/ai-studio',         '36,842',  26],
              ['/shop/astor-sofa',   '28,106',  20],
              ['/budget-calculator', '22,840',  16],
            ].map(([p,v,w])=>(
              <div key={p}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-mono text-xs text-[color:var(--muted)]">{p}</span>
                  <span className="font-medium">{v}</span>
                </div>
                <div className="h-1.5 bg-neutral-100 rounded-full">
                  <div className="h-full bg-[color:var(--fern-700)] rounded-full" style={{width:`${w}%`}}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="font-display text-lg mb-4">Devices</div>
          <div className="flex items-center gap-4">
            <DonutChart segments={[{value:58,color:'#143826'},{value:36,color:'#b48a4a'},{value:6,color:'#8a7a5c'}]} size={140}/>
            <div className="text-sm space-y-2">
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[color:var(--fern-900)]"/>Mobile 58%</div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[color:var(--gold)]"/>Desktop 36%</div>
              <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{background:'#8a7a5c'}}/>Tablet 6%</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="font-display text-lg mb-4">Top cities</div>
          <div className="space-y-2 text-sm">
            {[['Bangalore',24],['Mumbai',18],['Delhi NCR',14],['Chennai',11],['Pune',9],['Hyderabad',8]].map(([c,p])=>(
              <div key={c}>
                <div className="flex justify-between"><span>{c}</span><span className="font-medium">{p}%</span></div>
                <div className="h-1 bg-neutral-100 rounded-full mt-1"><div className="h-full bg-[color:var(--fern-700)] rounded-full" style={{width:`${p*4}%`}}/></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="font-display text-lg mb-4">Conversion funnel</div>
          <div className="space-y-2 text-sm">
            {[
              ['Visitors',    142482, 100],
              ['Product view',48206,  34],
              ['Add to cart', 12480,  9],
              ['Checkout',    5240,   4],
              ['Purchase',    4820,   3.4],
            ].map(([l,n,p])=>(
              <div key={l}>
                <div className="flex justify-between text-xs mb-1"><span className="text-[color:var(--muted)]">{l}</span><span className="font-medium">{n.toLocaleString('en-IN')}</span></div>
                <div className="h-5 bg-neutral-100 rounded"><div className="h-full bg-[color:var(--fern-700)] rounded flex items-center justify-end px-2 text-[10px] text-white" style={{width:`${p}%`}}>{p}%</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
