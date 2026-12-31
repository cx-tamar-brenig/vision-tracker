export default function TaskItem({ task, category, meta, onToggle, onDelete }) {
  return (
    <div className="aspect-square flex flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between">
        <label className="flex cursor-pointer items-center">
          <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} className="h-4 w-4 accent-emerald-500" />
          <span className="sr-only">{task.done ? 'סמן כלא הושלמה' : 'סמן כהושלמה'}</span>
        </label>
        <button type="button" aria-label="מחיקת משימה" onClick={() => onDelete(task.id)} className="text-xs text-slate-400 transition hover:text-rose-600">✕</button>
      </div>
      <span className={`break-words text-sm font-medium ${task.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{task.title}</span>
      <div className="flex flex-wrap items-center gap-1.5">
        {meta && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">{meta}</span>}
        <span style={{ backgroundColor: category?.color || '#F1F5F9' }} className="rounded-full px-2.5 py-0.5 text-[11px] text-slate-700">{category?.name || 'כללי'}</span>
      </div>
    </div>
  );
}
