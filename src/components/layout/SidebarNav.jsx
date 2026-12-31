const TABS = [
  { id: 'vision', label: 'לוח חזון' },
  { id: 'daily', label: 'משימות יומיות' },
  { id: 'weekly', label: 'משימות שבועיות' },
  { id: 'summary', label: 'סיכומים (יומי–שנתי)' },
  { id: 'categories', label: 'ניהול קטגוריות' },
];

export default function SidebarNav({ active, onChange, onSignOut }) {
  return (
    <aside className="hidden md:flex w-60 shrink-0 flex-col gap-2 bg-white border-l border-slate-100 p-4">
      <div className="text-lg font-bold text-slate-800 mb-3">החזון שלי</div>
      {TABS.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} className={`text-right px-4 py-2.5 rounded-xl text-sm font-medium ${active === t.id ? 'bg-indigo-50 text-indigo-800' : 'text-slate-600 hover:bg-slate-50'}`}>
          {t.label}
        </button>
      ))}
      {onSignOut && (
        <button onClick={onSignOut} className="mt-auto text-right px-4 py-2.5 rounded-xl text-xs font-medium text-rose-700 bg-rose-50/70 hover:bg-rose-50">
          התנתקות
        </button>
      )}
    </aside>
  );
}
