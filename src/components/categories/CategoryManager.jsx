import { useState } from 'react';

const PASTEL_PRESETS = ['#FDE2E4', '#FFF1E6', '#E2ECE9', '#EDE7F6', '#E0F2FE', '#FEF9C3'];

export default function CategoryManager({ categories, onAdd, onDelete }) {
  const [name, setName] = useState('');
  const [color, setColor] = useState(PASTEL_PRESETS[0]);

  const submit = (e) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return;
    onAdd({ id: `cat_${Date.now()}`, name: clean, color });
    setName('');
  };

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-slate-800">ניהול קטגוריות</h2>
      <form onSubmit={submit} className="bg-white p-4 rounded-2xl border border-slate-100 flex flex-wrap gap-2 items-center">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="שם קטגוריה חדשה..." className="flex-1 min-w-40 px-3 py-2 rounded-xl bg-slate-50 text-sm" />
        <div className="flex gap-1.5">
          {PASTEL_PRESETS.map((hex) => (
            <button key={hex} type="button" onClick={() => setColor(hex)} style={{ backgroundColor: hex }} className={`w-6 h-6 rounded-full border ${color === hex ? 'ring-2 ring-slate-700 border-white' : 'border-slate-200'}`} />
          ))}
        </div>
        <button className="px-4 py-2 rounded-xl bg-indigo-100 text-indigo-900 text-sm font-medium">הוספה</button>
      </form>
      <div className="grid sm:grid-cols-2 gap-2">
        {categories.map((cat) => (
          <div key={cat.id} style={{ backgroundColor: cat.color }} className="flex items-center justify-between px-4 py-3 rounded-2xl border border-white">
            <span className="text-sm font-medium text-slate-800">{cat.name}</span>
            <button onClick={() => onDelete(cat.id)} className="text-xs text-slate-600 hover:text-rose-700">מחיקה</button>
          </div>
        ))}
      </div>
    </section>
  );
}
