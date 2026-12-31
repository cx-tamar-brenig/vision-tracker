const KEY = 'vision_tracker_state_v1';

export function loadLocalState(fallback) {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

export function saveLocalState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
}

export async function syncToSupabase(supabaseClient, userId, payload) {
  if (!supabaseClient || !userId) return;
  await supabaseClient.from('user_vision_state').upsert({
    user_id: userId,
    vision_cards: payload.visionCards ?? [],
    history: payload.history ?? {},
    reflections: payload.reflections ?? { daily: '', weekly: '', monthly: '', yearly: '' },
    last_reset_date: payload.lastResetDate ?? new Date().toISOString().slice(0, 10),
    updated_at: new Date().toISOString(),
  });
}
