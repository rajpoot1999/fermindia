import AdminPageHead from '../../components/admin/AdminPageHead.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import Icon from '../../components/Icon.jsx';

const templates = [
  { name:'Order confirmation',     ev:'Order placed',          ch:['Email','SMS','WhatsApp'],       active:true },
  { name:'Payment success',        ev:'Payment captured',      ch:['Email','SMS','WhatsApp'],       active:true },
  { name:'Manufacturing started',  ev:'WO created',            ch:['Email','WhatsApp'],              active:true },
  { name:'Dispatch update',        ev:'Order shipped',         ch:['Email','SMS','WhatsApp','Push'], active:true },
  { name:'Delivery complete',      ev:'Order delivered',       ch:['Email','SMS'],                   active:true },
  { name:'Design approval request',ev:'Designer uploads',      ch:['Email','WhatsApp','Push'],       active:true },
  { name:'Project milestone',      ev:'Stage complete',        ch:['WhatsApp','Push'],               active:true },
  { name:'Payment reminder',       ev:'Milestone due',         ch:['Email','SMS','WhatsApp'],        active:true },
  { name:'Warranty expiring',      ev:'60 days before',        ch:['Email'],                         active:true },
  { name:'Abandoned cart',         ev:'Cart idle 24h',         ch:['Email','WhatsApp'],              active:false },
];

export default function AdminNotifications() {
  return (
    <>
      <AdminPageHead
        title="Notifications"
        sub="Event-based messaging templates — email, SMS, WhatsApp, push."
        actions={
          <button className="btn-primary px-4 py-2 rounded-md text-sm flex items-center gap-2">
            <Icon name="plus" className="w-4 h-4" /> New template
          </button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Sent today"      value="4,284" icon="mail"/>
        <StatCard label="Delivery rate"   value="98.4%" delta="+0.2%" icon="check"/>
        <StatCard label="Open rate"       value="62%"   delta="+4%"   icon="chat"/>
        <StatCard label="Failures"        value="18"    trend="down"  icon="shield"/>
      </div>

      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="p-4 border-b border-neutral-100 font-display text-lg">Templates</div>
        <div className="divide-y divide-neutral-100">
          {templates.map(t=>(
            <div key={t.name} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={t.active} className="sr-only peer"/>
                  <div className="w-10 h-5 bg-neutral-200 rounded-full peer peer-checked:bg-[color:var(--fern-800)] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"/>
                </label>
                <div>
                  <div className="font-medium text-sm">{t.name}</div>
                  <div className="text-xs text-[color:var(--muted)]">Trigger: {t.ev}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {t.ch.map(c => <span key={c} className="text-[10px] uppercase tracking-widest bg-[color:var(--fern-50)] text-[color:var(--fern-800)] px-2 py-0.5 rounded">{c}</span>)}
                <button className="ml-3 text-xs text-[color:var(--fern-800)] font-medium">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
