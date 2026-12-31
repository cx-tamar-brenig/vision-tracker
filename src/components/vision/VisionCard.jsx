export default function VisionCard({ card, category, onDelete }) {
  return (
    <div style={{ backgroundColor: category?.color || '#F8FAFC' }} className="p-4 rounded-2xl border border-white shadow-sm flex flex-col justify-between gap-3">
      <div>
        <span className="inline-block text-[11px] px-2.5 py-0.5 rounded-full bg-white/75 text-slate-700 mb-2">{category?.name || 'כללי'}</span>
        <h3 className="font-semibold text-slate-800">{card.title}</h3>
        {card.quote && <p className="text-xs text-slate-600 mt-1">{card.quote}</p>}
      </div>
      <button onClick={() => onDelete(card.id)} className="self-end text-[11px] text-slate-500 hover:text-rose-600">הסרה</button>
    </div>
  );
}
