export default function StatCard({ label, value, colorClass = 'bg-rose-50 text-rose-700' }) {
  return (
    <div className={`p-4 rounded-2xl border border-white/60 shadow-sm ${colorClass}`}>
      <div className="text-xs opacity-80 mb-1">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}
