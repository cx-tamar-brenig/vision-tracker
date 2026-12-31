const PERIODS = [
  { id: 'daily', label: 'יומי' },
  { id: 'weekly', label: 'שבועי' },
  { id: 'monthly', label: 'חודשי' },
  { id: 'yearly', label: 'שנתי' },
];

export default function PeriodTabs({ active, onChange }) {
  return (
    <div className="flex gap-2 bg-white/80 p-1.5 rounded-2xl border border-slate-100">
      {PERIODS.map((p) => (
        <button key={p.id} onClick={() => onChange(p.id)} className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${active === p.id ? 'bg-indigo-100 text-indigo-800 shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}>
          {p.label}
        </button>
      ))}
    </div>
  );
}
