export const DEFAULT_CATEGORIES = [
  { id: 'home', name: 'בית', color: '#FDE2E4' },
  { id: 'family', name: 'משפחה', color: '#FFF1E6' },
  { id: 'work', name: 'עבודה', color: '#E2ECE9' },
  { id: 'growth', name: 'צמיחה', color: '#EDE7F6' },
  { id: 'health', name: 'בריאות', color: '#E0F2FE' },
];

export const INITIAL_STATE = {
  categories: DEFAULT_CATEGORIES,
  visionCards: [],
  dailyTasks: [],
  weeklyTasks: [],
  history: {},
  reflections: { daily: '', weekly: '', monthly: '', yearly: '' },
  lastResetDate: new Date().toISOString().slice(0, 10),
};
