import { useState } from 'react';
import CategoryFilter from '../common/CategoryFilter';
import VisionCard from './VisionCard';

export default function VisionBoard({ cards, categories, onAdd, onDelete }) {
  const [filter, setFilter] = useState('all');
  const [title, setTitle] = useState('');
  const [quote, setQuote] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'home');

  const visible = filter === 'all' ? cards : cards.filter((c) => c.categoryId === filter);

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ id: String(Date.now()), title: title.trim(), quote: quote.trim(), categoryId });
    setTitle('');
    setQuote('');
  };

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-slate-800">לוח חזון לשנה הבאה</h2>
      <CategoryFilter categories={categories} selected={filter} onSelect={setFilter} />
      <form onSubmit={submit} className="bg-white p-3 rounded-2xl border border-slate-100 flex flex-wrap gap-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="כותרת חזון..." className="flex-1 min-w-40 px-3 py-2 rounded-xl bg-slate-50 text-sm" />
        <input value={quote} onChange={(e) => setQuote(e.target.value)} placeholder="משפט מוטיבציה (אופציונלי)" className="flex-1 min-w-44 px-3 py-2 rounded-xl bg-slate-50 text-sm" />
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="px-3 py-2 rounded-xl bg-slate-50 text-sm">
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button className="px-4 py-2 rounded-xl bg-indigo-100 text-indigo-900 text-sm font-medium">הוספה</button>
      </form>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {visible.map((card) => (
          <VisionCard key={card.id} card={card} category={categories.find((c) => c.id === card.categoryId)} onDelete={onDelete} />
        ))}
      </div>
    </section>
  );
}
