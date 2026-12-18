import Icon from '../Icon.jsx';

export default function StatCard({ label, value, delta, icon = 'layers', trend = 'up' }) {
  const positive = trend === 'up';
  return (
    <div className="bg-white rounded-xl p-5 border border-neutral-200">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-[color:var(--muted)]">{label}</div>
          <div className="font-display text-2xl md:text-3xl text-[color:var(--fern-900)] mt-2">{value}</div>
          {delta && (
            <div className={`text-xs mt-2 flex items-center gap-1 ${positive ? 'text-[color:var(--fern-700)]' : 'text-red-600'}`}>
              <Icon name={positive ? 'arrow' : 'arrowDown'} className="w-3 h-3" />
              {delta}
            </div>
          )}
        </div>
        <div className="w-10 h-10 rounded-md bg-[color:var(--fern-50)] flex items-center justify-center">
          <Icon name={icon} className="w-5 h-5 text-[color:var(--fern-800)]" />
        </div>
      </div>
    </div>
  );
}
