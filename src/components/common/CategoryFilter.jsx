export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      <button
        onClick={() => onSelect('all')}
        className={`px-3 py-1.5 rounded-full text-xs shrink-0 border ${
          selected === 'all' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200'
        }`}
      >
        הכול
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          style={{ backgroundColor: selected === cat.id ? cat.color : '#FFFFFF' }}
          className="px-3 py-1.5 rounded-full text-xs text-slate-700 shrink-0 border border-slate-200"
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
