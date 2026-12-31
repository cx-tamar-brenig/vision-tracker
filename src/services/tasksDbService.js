export async function fetchTasks(supabase, userId) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: true });
  if (error) throw error;
  return {
    dailyTasks: data.filter((t) => t.kind === 'daily'),
    weeklyTasks: data.filter((t) => t.kind === 'weekly'),
  };
}

export async function insertTask(supabase, userId, kind, task) {
  const { data, error } = await supabase
    .from('tasks')
    .insert({
      user_id: userId,
      kind,
      title: task.title,
      category_id: task.categoryId,
      day: task.day || 'כל השבוע',
      done: false,
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateTaskDone(supabase, taskId, done) {
  const { error } = await supabase.from('tasks').update({ done }).eq('id', taskId);
  if (error) throw error;
}

export async function deleteTaskById(supabase, taskId) {
  const { error } = await supabase.from('tasks').delete().eq('id', taskId);
  if (error) throw error;
}

export async function resetDailyTasksInDb(supabase, userId) {
  const { error } = await supabase
    .from('tasks')
    .update({ done: false })
    .eq('user_id', userId)
    .eq('kind', 'daily');
  if (error) throw error;
}
