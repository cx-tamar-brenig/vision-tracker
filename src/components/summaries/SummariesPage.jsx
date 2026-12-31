import { useState, useMemo } from 'react';
import PeriodTabs from './PeriodTabs';
import StatCard from './StatCard';
import CategoryBreakdown from './CategoryBreakdown';
import { aggregateHistory } from '../../services/summaryService';

export default function SummariesPage({ history, categories, reflection, onSaveReflection }) {
  const [period, setPeriod] = useState('weekly');
  const stats = useMemo(() => aggregateHistory(history, period), [history, period]);

  const reflectionLabel = {
    daily: 'משפט סיכום להיום',
    weekly: 'מה עבד טוב השבוע ומה לשפר?',
    monthly: 'תובנה מרכזית מהחודש',
    yearly: 'הישגים ורגעים מרכזיים השנה',
  }[period];

  return (
    <div className="space-y-5" dir="rtl">
      <h2 className="text-xl font-bold text-slate-800">סיכומים ומעקב</h2>
      <PeriodTabs active={period} onChange={setPeriod} />
      <div className="grid grid-cols-3 gap-3">
        <StatCard label="השלמה" value={`${stats.percent}%`} colorClass="bg-emerald-50 text-emerald-700" />
        <StatCard label="משימות שבוצעו" value={`${stats.completed}/${stats.total}`} colorClass="bg-sky-50 text-sky-700" />
        <StatCard label="ימים מתועדים" value={stats.daysCount} colorClass="bg-amber-50 text-amber-700" />
      </div>
      <CategoryBreakdown byCategory={stats.byCategory} categories={categories} />
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <label className="block text-sm font-medium text-slate-700 mb-2">{reflectionLabel}</label>
        <textarea rows={3} value={reflection?.[period] || ''} onChange={(e) => onSaveReflection(period, e.target.value)} placeholder="כתבי כאן בקצרה..." className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100" />
      </div>
    </div>
  );
}
