const TABS = [
  { id: 'vision', label: 'חזון' },
  { id: 'daily', label: 'יומי' },
  { id: 'weekly', label: 'שבועי' },
  { id: 'summary', label: 'סיכומים' },
  { id: 'categories', label: 'תחומים' },
];

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-slate-100 flex justify-around py-2 z-20">
      {TABS.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} className={`px-2.5 py-1.5 rounded-xl text-xs font-medium ${active === t.id ? 'bg-rose-50 text-rose-800' : 'text-slate-500'}`}>
          {t.label}
        </button>
      ))}
    </nav>
  );
}
