import { useEffect, useState } from 'react';
import AuthGate from './components/auth/AuthGate';
import SidebarNav from './components/layout/SidebarNav';
import BottomNav from './components/layout/BottomNav';
import VisionBoard from './components/vision/VisionBoard';
import DailyTasks from './components/tasks/DailyTasks';
import WeeklyTasks from './components/tasks/WeeklyTasks';
import SummariesPage from './components/summaries/SummariesPage';
import CategoryManager from './components/categories/CategoryManager';
import { INITIAL_STATE } from './data/defaultData';
import { supabase } from './services/supabaseClient';
import { loadLocalState, saveLocalState, syncToSupabase } from './services/storageService';
import { fetchTasks, insertTask, updateTaskDone, deleteTaskById } from './services/tasksDbService';
import { fetchCategories, upsertCategory, deleteCategoryById } from './services/categoriesDbService';

export default function App() {
  const [tab, setTab] = useState('vision');
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState('');
  const [state, setState] = useState(() => loadLocalState(INITIAL_STATE));

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !user) return;
    fetchTasks(supabase, user.id).then(({ dailyTasks, weeklyTasks }) => setState((s) => ({ ...s, dailyTasks, weeklyTasks }))).catch(() => {});
    fetchCategories(supabase, user.id).then((cats) => {
      if (cats?.length) setState((s) => ({ ...s, categories: cats }));
    }).catch(() => {});
  }, [user]);

  useEffect(() => {
    saveLocalState(state);
  }, [state]);

  const signIn = async (email, password) => {
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError('פרטי ההתחברות שגויים');
  };

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
  };

  const addTask = async (kind, task) => {
    const tempId = `tmp_${Date.now()}`;
    const key = kind === 'daily' ? 'dailyTasks' : 'weeklyTasks';
    setState((s) => ({ ...s, [key]: [...s[key], { ...task, id: tempId }] }));
    if (supabase && user) {
      const saved = await insertTask(supabase, user.id, kind, task);
      setState((s) => ({ ...s, [key]: s[key].map((t) => (t.id === tempId ? saved : t)) }));
    }
  };

  const toggleTask = async (kind, id) => {
    const key = kind === 'daily' ? 'dailyTasks' : 'weeklyTasks';
    const current = state[key].find((t) => t.id === id);
    if (!current) return;
    const nextDone = !current.done;
    setState((s) => ({ ...s, [key]: s[key].map((t) => (t.id === id ? { ...t, done: nextDone } : t)) }));
    if (supabase && user && !String(id).startsWith('tmp_')) await updateTaskDone(supabase, id, nextDone);
  };

  const deleteTask = async (kind, id) => {
    const key = kind === 'daily' ? 'dailyTasks' : 'weeklyTasks';
    setState((s) => ({ ...s, [key]: s[key].filter((t) => t.id !== id) }));
    if (supabase && user && !String(id).startsWith('tmp_')) await deleteTaskById(supabase, id);
  };

  const addCategory = async (category) => {
    setState((s) => ({ ...s, categories: [...s.categories, category] }));
    if (supabase && user) await upsertCategory(supabase, user.id, category).catch(() => {});
  };

  const deleteCategory = async (categoryId) => {
    setState((s) => ({ ...s, categories: s.categories.filter((c) => c.id !== categoryId) }));
    if (supabase && user) await deleteCategoryById(supabase, user.id, categoryId).catch(() => {});
  };

  const handleStateChange = (updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (supabase && user) syncToSupabase(supabase, user.id, next).catch(() => {});
      return next;
    });
  };

  if (supabase && !user) {
    return <div dir="rtl" className="min-h-screen bg-[#FAF8F6] p-4"><AuthGate onSignIn={signIn} error={authError} /></div>;
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAF8F6] text-slate-800 flex">
      <SidebarNav active={tab} onChange={setTab} onSignOut={supabase ? signOut : null} />
      <main className="flex-1 max-w-5xl mx-auto p-4 pb-24 md:pb-8">
        {tab === 'vision' && <VisionBoard cards={state.visionCards} categories={state.categories} onAdd={(card) => handleStateChange((s) => ({ ...s, visionCards: [card, ...s.visionCards] }))} onDelete={(id) => handleStateChange((s) => ({ ...s, visionCards: s.visionCards.filter((c) => c.id !== id) }))} />}
        {tab === 'daily' && <DailyTasks tasks={state.dailyTasks} categories={state.categories} onAdd={(task) => addTask('daily', task)} onToggle={(id) => toggleTask('daily', id)} onDelete={(id) => deleteTask('daily', id)} />}
        {tab === 'weekly' && <WeeklyTasks tasks={state.weeklyTasks} categories={state.categories} onAdd={(task) => addTask('weekly', task)} onToggle={(id) => toggleTask('weekly', id)} onDelete={(id) => deleteTask('weekly', id)} />}
        {tab === 'summary' && <SummariesPage history={state.history} categories={state.categories} reflection={state.reflections} onSaveReflection={(period, text) => handleStateChange((s) => ({ ...s, reflections: { ...s.reflections, [period]: text } }))} />}
        {tab === 'categories' && <CategoryManager categories={state.categories} onAdd={addCategory} onDelete={deleteCategory} />}
      </main>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
