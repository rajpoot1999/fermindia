import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import StatusBadge from '../../components/admin/StatusBadge.jsx';
import Icon from '../../components/Icon.jsx';

const projects = [
  { id:'FRN-INT-104', c:'Ananya Mehra', site:'Prestige Lakeside, Bangalore', scope:'Full Home 3BHK',  des:'Ritu K.',   mgr:'Sanjay P.', stage:'Design Review',    prog:37, due:'7 Jan 2027', value:'₹18L' },
  { id:'FRN-INT-103', c:'Kabir Khan',   site:'DLF Crest, Gurugram',           scope:'Villa',           des:'Arjun V.',  mgr:'Priya M.',  stage:'Manufacturing',    prog:64, due:'22 Dec 2026',value:'₹52L' },
  { id:'FRN-INT-102', c:'Priya Nair',   site:'Brigade Gateway, Bangalore',    scope:'Modular Kitchen', des:'Meera P.',  mgr:'Amit R.',   stage:'Site Execution',   prog:82, due:'18 Dec 2026',value:'₹6L' },
  { id:'FRN-INT-101', c:'Devika Iyer',  site:'Prestige Finsbury, Chennai',    scope:'Bath + Bedroom',  des:'Siddharth B.',mgr:'Vikram S.',stage:'Installation',   prog:95, due:'15 Dec 2026',value:'₹8L' },
  { id:'FRN-INT-100', c:'Rohit Sharma', site:'Lodha Belmondo, Mumbai',        scope:'Full Home 4BHK',  des:'Ritu K.',   mgr:'Sanjay P.', stage:'Design Review',    prog:22, due:'15 Feb 2027',value:'₹34L' },
];

export default function AdminIntProjects() {
  return (
    <>
      <AdminPageHead
        title="Interior projects"
        sub="Track every project — stage, deadline, team, payment."
        actions={
          <>
            <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
              <Icon name="plus" className="w-4 h-4" /> New project
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Active projects" value="18" icon="hammer"/>
        <StatCard label="Total pipeline"  value="₹2.14Cr" delta="+14%" icon="rupee"/>
        <StatCard label="On schedule"     value="94%" delta="+3%" icon="check"/>
        <StatCard label="Due this month"  value="7" icon="calendar"/>
      </div>

      <div className="space-y-4">
        {projects.map(p=>(
          <div key={p.id} className="bg-white rounded-xl border border-neutral-200 p-5 hover:border-[color:var(--fern-700)] transition">
            <div className="grid md:grid-cols-[1fr_auto] gap-4 items-start">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-xs font-mono text-[color:var(--muted)]">{p.id}</span>
                  <StatusBadge status={p.stage}/>
                </div>
                <div className="font-display text-xl text-[color:var(--fern-900)]">{p.c}</div>
                <div className="text-sm text-[color:var(--muted)] mt-1 flex items-center gap-2">
                  <Icon name="pin" className="w-3 h-3"/> {p.site}
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-xl text-[color:var(--fern-800)]">{p.value}</div>
                <div className="text-xs text-[color:var(--muted)] mt-1">Due {p.due}</div>
              </div>
            </div>

            <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Scope</div>
                <div className="font-medium mt-0.5">{p.scope}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Designer</div>
                <div className="font-medium mt-0.5">{p.des}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-[color:var(--muted)]">Project Manager</div>
                <div className="font-medium mt-0.5">{p.mgr}</div>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-[color:var(--muted)]">Progress</span>
                <span className="font-medium">{p.prog}%</span>
              </div>
              <div className="w-full h-2 bg-neutral-100 rounded-full">
                <div className="h-full bg-[color:var(--fern-800)] rounded-full" style={{width:`${p.prog}%`}}/>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 pt-4 border-t border-neutral-100">
              <button className="text-sm text-[color:var(--fern-800)] font-medium hover:underline">Open project</button>
              <span className="text-neutral-300">|</span>
              <button className="text-sm text-[color:var(--muted)] hover:text-[color:var(--fern-800)]">Message customer</button>
              <span className="text-neutral-300">|</span>
              <button className="text-sm text-[color:var(--muted)] hover:text-[color:var(--fern-800)]">Upload design</button>
              <span className="text-neutral-300">|</span>
              <button className="text-sm text-[color:var(--muted)] hover:text-[color:var(--fern-800)]">Request approval</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
