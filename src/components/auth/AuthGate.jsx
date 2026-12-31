import { useState } from 'react';

export default function AuthGate({ onSignIn, error }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = (e) => {
    e.preventDefault();
    onSignIn(email.trim(), password);
  };

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto mt-16 bg-white p-5 rounded-2xl border border-slate-100 space-y-3">
      <h2 className="text-lg font-bold text-slate-800">התחברות לסנכרון</h2>
      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="אימייל" className="w-full px-3 py-2 rounded-xl bg-slate-50 text-sm" />
      <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="סיסמה" className="w-full px-3 py-2 rounded-xl bg-slate-50 text-sm" />
      {error && <p className="text-xs text-rose-600">{error}</p>}
      <button className="w-full py-2 rounded-xl bg-indigo-100 text-indigo-900 text-sm font-medium">כניסה</button>
    </form>
  );
}
