export default function CategoryBreakdown({ byCategory, categories }) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-3">
      <h3 className="text-sm font-semibold text-slate-700">התקדמות לפי תחומים</h3>
      {categories.map((cat) => {
        const item = byCategory[cat.id] || { completed: 0, total: 0 };
        const pct = item.total > 0 ? Math.round((item.completed / item.total) * 100) : 0;
        return (
          <div key={cat.id} className="space-y-1">
            <div className="flex justify-between text-xs text-slate-600">
              <span>{cat.name}</span>
              <span>{pct}% ({item.completed}/{item.total})</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: cat.color }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
