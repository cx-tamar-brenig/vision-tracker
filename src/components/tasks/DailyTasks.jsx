import { useState } from 'react';
import CategoryFilter from '../common/CategoryFilter';
import TaskItem from './TaskItem';

export default function DailyTasks({ tasks, categories, onAdd, onToggle, onDelete }) {
  const [filter, setFilter] = useState('all');
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'home');

  const visible = filter === 'all' ? tasks : tasks.filter((t) => (t.category_id || t.categoryId) === filter);
  const doneCount = tasks.filter((t) => t.done).length;

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), categoryId, done: false });
    setTitle('');
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800">משימות יומיות</h2>
        <span className="text-xs px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium">{doneCount}/{tasks.length} הושלמו היום</span>
      </div>
      <CategoryFilter categories={categories} selected={filter} onSelect={setFilter} />
      <form onSubmit={submit} className="flex gap-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="משימה יומית חדשה..." className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm" />
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm">
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-900 text-sm font-medium">הוספה</button>
      </form>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((task) => {
          const catId = task.category_id || task.categoryId;
          return <TaskItem key={task.id} task={task} category={categories.find((c) => c.id === catId)} onToggle={onToggle} onDelete={onDelete} />;
        })}
      </div>
    </section>
  );
}
