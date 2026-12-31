const STATUS = {
  checking: { label: 'בודק חיבור למסד הנתונים...', color: 'bg-amber-400' },
  connected: { label: 'מחובר למסד הנתונים', color: 'bg-emerald-500' },
  disconnected: { label: 'אין חיבור למסד הנתונים', color: 'bg-rose-500' },
  unconfigured: { label: 'מסד הנתונים לא מוגדר', color: 'bg-slate-400' },
  signedOut: { label: 'יש להתחבר כדי לבדוק חיבור', color: 'bg-slate-400' },
};

export default function DbConnectionStatus({ status }) {
  const { label, color } = STATUS[status];

  return (
    <div role="status" className="flex items-center justify-end gap-2 text-xs text-slate-600">
      <span className={`h-2 w-2 rounded-full ${color}`} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
