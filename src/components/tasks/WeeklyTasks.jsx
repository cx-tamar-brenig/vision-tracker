import { useState } from 'react';
import TaskItem from './TaskItem';

const DAYS = ['כל השבוע', 'ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי'];

export default function WeeklyTasks({ tasks, categories, onAdd, onToggle, onDelete }) {
  const [title, setTitle] = useState('');
  const [day, setDay] = useState('כל השבוע');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'home');

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), day, categoryId, done: false });
    setTitle('');
  };

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-bold text-slate-800">משימות שבועיות</h2>
      <form onSubmit={submit} className="flex flex-wrap gap-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="יעד או משימה שבועית..." className="flex-1 min-w-44 px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm" />
        <select value={day} onChange={(e) => setDay(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm">
          {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-sm">
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button className="px-4 py-2 rounded-xl bg-sky-100 text-sky-900 text-sm font-medium">הוספה</button>
      </form>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {tasks.map((task) => {
          const catId = task.category_id || task.categoryId;
          return <TaskItem key={task.id} task={task} meta={task.day} category={categories.find((c) => c.id === catId)} onToggle={onToggle} onDelete={onDelete} />;
        })}
      </div>
    </section>
  );
}
