export function aggregateHistory(history, period) {
  const now = new Date();
  const entries = Object.entries(history || {}).filter(([dateStr]) => {
    const d = new Date(dateStr);
    if (period === 'daily') return dateStr === now.toISOString().slice(0, 10);
    if (period === 'weekly') return (now - d) / 86400000 < 7;
    if (period === 'monthly') return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    if (period === 'yearly') return d.getFullYear() === now.getFullYear();
    return false;
  });

  const completed = entries.reduce((sum, [, val]) => sum + (val.completed || 0), 0);
  const total = entries.reduce((sum, [, val]) => sum + (val.total || 0), 0);
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

  const byCategory = {};
  entries.forEach(([, val]) => {
    Object.entries(val.byCategory || {}).forEach(([catId, [c, t]]) => {
      if (!byCategory[catId]) byCategory[catId] = { completed: 0, total: 0 };
      byCategory[catId].completed += c;
      byCategory[catId].total += t;
    });
  });

  return { daysCount: entries.length, completed, total, percent, byCategory };
}
