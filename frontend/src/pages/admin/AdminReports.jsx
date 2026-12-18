import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import BarChart, { LineChart, DonutChart } from '../../components/admin/BarChart.jsx';
import Icon from '../../components/Icon.jsx';

export default function AdminReports() {
  const reports = [
    { t:'Sales report',            d:'Daily sales, revenue, discounts',                last:'Updated 2h ago' },
    { t:'Product performance',     d:'Top sellers, slow movers, returns by SKU',        last:'Updated 1h ago' },
    { t:'Category performance',    d:'Revenue, units, margin by category',              last:'Updated 1h ago' },
    { t:'Inventory report',        d:'Current stock, warehouse-wise',                   last:'Live' },
    { t:'Manufacturing report',    d:'Work orders, production yield, scrap',            last:'Updated 30 min ago' },
    { t:'Interior project report', d:'Active projects, stages, timelines',              last:'Live' },
    { t:'Lead conversion report',  d:'Funnel, source, assigned exec',                   last:'Updated 15 min ago' },
    { t:'Customer report',         d:'Acquisition, repeat rate, LTV, segments',         last:'Updated 3h ago' },
    { t:'Refund report',           d:'Returns, refund processing, reasons',             last:'Updated 1 day ago' },
    { t:'Marketing performance',   d:'Campaigns, CTR, coupons used',                    last:'Updated 2h ago' },
    { t:'AI usage report',         d:'Generations, cost, feature-wise split',           last:'Updated 1h ago' },
    { t:'Audit log',               d:'Sensitive actions, admin changes',                last:'Live' },
  ];

  return (
    <>
      <AdminPageHead
        title="Reports & analytics"
        sub="12 pre-built reports. Schedule, export, download CSV/Excel."
        actions={
          <>
            <select className="px-3 py-2 border border-neutral-200 rounded-md text-sm bg-white">
              <option>Last 30 days</option><option>This quarter</option><option>YTD</option><option>Custom range</option>
            </select>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Revenue (30d)"  value="₹48.6L" delta="+12%" icon="rupee"/>
        <StatCard label="Orders (30d)"   value="486"    delta="+8%"  icon="bag"/>
        <StatCard label="AOV"            value="₹8,246" delta="+2%"  icon="layers"/>
        <StatCard label="Return rate"    value="1.9%"   delta="−0.3%" trend="down" icon="truck"/>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-display text-lg">Revenue by category</div>
              <div className="text-xs text-[color:var(--muted)]">Last 90 days</div>
            </div>
          </div>
          <BarChart
            data={[32,18,24,14,9,22,11,6]}
            labels={['Sofas','Beds','Kitch','Ward','Chrs','Dine','Stor','Decor']}
            height={200}
          />
        </div>
        <div className="bg-white rounded-xl border border-neutral-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-display text-lg">Marketing channels</div>
              <div className="text-xs text-[color:var(--muted)]">Attribution, last 30 days</div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <DonutChart segments={[
              {value:38,color:'#143826'},
              {value:22,color:'#b48a4a'},
              {value:18,color:'#2a6b48'},
              {value:14,color:'#8a7a5c'},
              {value:8,color:'#cfcfcf'},
            ]} size={160}/>
            <div className="flex-1 space-y-2 text-sm">
              {[['Organic','38%','#143826'],['Instagram','22%','#b48a4a'],['Referral','18%','#2a6b48'],['Google Ads','14%','#8a7a5c'],['Other','8%','#cfcfcf']].map(([l,v,c])=>(
                <div key={l} className="flex items-center justify-between">
                  <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full" style={{background:c}}/>{l}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map(r=>(
          <div key={r.t} className="bg-white rounded-xl border border-neutral-200 p-5 hover:border-[color:var(--fern-700)] transition cursor-pointer">
            <div className="flex items-start justify-between">
              <Icon name="layers" className="w-5 h-5 text-[color:var(--fern-800)]"/>
              <span className="text-[10px] uppercase tracking-widest text-[color:var(--muted)]">{r.last}</span>
            </div>
            <div className="font-display text-lg mt-4 text-[color:var(--fern-900)]">{r.t}</div>
            <div className="text-sm text-[color:var(--muted)] mt-1">{r.d}</div>
            <div className="mt-4 flex items-center gap-2 text-xs">
              <button className="px-2 py-1 text-[color:var(--fern-800)] font-medium hover:underline">View</button>
              <button className="px-2 py-1 text-[color:var(--fern-800)] font-medium hover:underline">Download CSV</button>
              <button className="px-2 py-1 text-[color:var(--muted)] hover:text-[color:var(--fern-800)]">Schedule</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
