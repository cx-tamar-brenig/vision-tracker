export async function fetchCategories(supabase, userId) {
  const { data, error } = await supabase
    .from('categories')
    .select('id, name, color')
    .eq('user_id', userId)
    .order('name', { ascending: true });
  if (error) throw error;
  return data;
}

export async function upsertCategory(supabase, userId, category) {
  const { data, error } = await supabase
    .from('categories')
    .upsert(
      { user_id: userId, id: category.id, name: category.name.trim(), color: category.color },
      { onConflict: 'user_id,id' }
    )
    .select('id, name, color')
    .single();
  if (error) throw error;
  return data;
}

export async function deleteCategoryById(supabase, userId, categoryId) {
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('user_id', userId)
    .eq('id', categoryId);
  if (error) throw error;
}
