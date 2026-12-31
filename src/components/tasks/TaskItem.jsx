export default function TaskItem({ task, category, meta, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between gap-3 bg-white px-4 py-3 rounded-2xl border border-slate-100">
      <label className="flex items-center gap-3 flex-1 cursor-pointer">
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} className="w-4 h-4 accent-emerald-500" />
        <span className={`text-sm ${task.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>{task.title}</span>
      </label>
      <div className="flex items-center gap-2 shrink-0">
        {meta && <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{meta}</span>}
        <span style={{ backgroundColor: category?.color || '#F1F5F9' }} className="text-[11px] px-2.5 py-0.5 rounded-full text-slate-700">{category?.name || 'כללי'}</span>
        <button onClick={() => onDelete(task.id)} className="text-xs text-slate-400 hover:text-rose-600">✕</button>
      </div>
    </div>
  );
}
