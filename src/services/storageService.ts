import type { AppState } from '../types';

const STORAGE_KEY = 'lumora_study_state_v3';

export function getStoredState(): AppState {
  // Always return a clean, empty state on page refresh/initialization
  return {
    notes: [],
    summaries: [],
    flashcards: [],
    quizzes: [],
    studyPlans: [],
    activeNoteId: null,
    bookmarkedIds: [],
    apiKey: '',
    selectedProvider: 'fallback'
  };
}

export function saveStoredState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Error writing to localStorage:', err);
  }
}
