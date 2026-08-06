export interface NoteItem {
  id: string;
  title: string;
  rawText: string;
  createdAt: string;
  chapterCount?: number;
}

export interface ChapterSummary {
  id: string;
  noteId: string;
  title: string;
  overview: string;
  keyPoints: string[];
  importantTopics: {
    name: string;
    description: string;
    priority: 'high' | 'medium' | 'critical';
  }[];
}

export interface Flashcard {
  id: string;
  noteId: string;
  chapter: string;
  question: string;
  answer: string;
  mastered: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudyDayTask {
  day: number;
  dateStr: string;
  focusArea: string;
  tasks: string[];
  estimatedMinutes: number;
  completed: boolean;
}

export interface StudyPlan {
  id: string;
  noteTitle: string;
  examDate: string;
  dailyHours: number;
  totalDays: number;
  schedule: StudyDayTask[];
}

export interface AppState {
  notes: NoteItem[];
  summaries: ChapterSummary[];
  flashcards: Flashcard[];
  quizzes: QuizQuestion[];
  studyPlans: StudyPlan[];
  activeNoteId: string | null;
  bookmarkedIds: string[];
  apiKey: string;
  selectedProvider: 'fallback' | 'anthropic' | 'openai';
}
