import { useState, useEffect } from 'react';
import type { AppState, ChapterSummary } from './types';
import { getStoredState, saveStoredState } from './services/storageService';
import { processNotesWithAI } from './services/aiEngine';
import { HeroSection } from './components/HeroSection';
import { NoteUploader } from './components/NoteUploader';
import { SummaryView } from './components/SummaryView';
import { FlashcardViewer } from './components/FlashcardViewer';
import { QuizView } from './components/QuizView';
import { StudyPlanner } from './components/StudyPlanner';
import { ProgressTracker } from './components/ProgressTracker';
import { ApiKeyModal } from './components/ApiKeyModal';
import { CheckCircle2 } from 'lucide-react';

export function App() {
  const [state, setState] = useState<AppState>(getStoredState);
  const [activeTab, setActiveTab] = useState<'upload' | 'summary' | 'flashcards' | 'quiz' | 'planner' | 'analytics'>('upload');
  const [workspaceOpen, setWorkspaceOpen] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync state changes to LocalStorage
  useEffect(() => {
    saveStoredState(state);
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Handle Note Processing
  const handleProcessNotes = async (title: string, rawText: string, examDate?: string, dailyHours?: number) => {
    setIsProcessing(true);
    try {
      const result = await processNotesWithAI(
        title,
        rawText,
        examDate,
        dailyHours || 2,
        state.apiKey,
        state.selectedProvider
      );

      const newNote = {
        id: result.summary.noteId,
        title,
        rawText,
        createdAt: new Date().toISOString().split('T')[0]
      };

      setState(prev => ({
        ...prev,
        notes: [newNote, ...prev.notes],
        summaries: [result.summary, ...prev.summaries],
        flashcards: [...result.flashcards, ...prev.flashcards],
        quizzes: [...result.quizzes, ...prev.quizzes],
        studyPlans: [result.studyPlan, ...prev.studyPlans],
        activeNoteId: newNote.id
      }));

      showToast('✨ Study assets generated successfully!');
      setActiveTab('summary');
    } catch (err: any) {
      showToast(`Error: ${err.message || 'Failed to process notes'}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // Handle Mastery Toggle
  const handleToggleMastery = (cardId: string) => {
    setState(prev => ({
      ...prev,
      flashcards: prev.flashcards.map(fc =>
        fc.id === cardId ? { ...fc, mastered: !fc.mastered } : fc
      )
    }));
  };

  // Handle Bookmark Toggle
  const handleToggleBookmark = (sumId: string) => {
    setState(prev => {
      const exists = prev.bookmarkedIds.includes(sumId);
      const updated = exists
        ? prev.bookmarkedIds.filter(id => id !== sumId)
        : [...prev.bookmarkedIds, sumId];
      return { ...prev, bookmarkedIds: updated };
    });
  };

  // Handle Study Task Completion Toggle
  const handleToggleTaskCompletion = (planId: string, dayNum: number) => {
    setState(prev => ({
      ...prev,
      studyPlans: prev.studyPlans.map(plan => {
        if (plan.id !== planId) return plan;
        return {
          ...plan,
          schedule: plan.schedule.map(day =>
            day.day === dayNum ? { ...day, completed: !day.completed } : day
          )
        };
      })
    }));
  };

  // Handle API Key Save
  const handleSaveApiKey = (key: string, provider: 'fallback' | 'anthropic' | 'openai') => {
    setState(prev => ({
      ...prev,
      apiKey: key,
      selectedProvider: provider
    }));
    showToast(`AI Model provider set to ${provider.toUpperCase()}`);
  };

  // Clear All Data
  const handleResetData = () => {
    localStorage.removeItem('lumora_study_state_v1');
    localStorage.removeItem('lumora_study_state_v2');
    localStorage.removeItem('lumora_study_state_v3');
    setState(getStoredState());
    showToast('All notes and study data cleared.');
  };

  const activeSummary: ChapterSummary | null =
    state.summaries.find(s => s.noteId === state.activeNoteId) || state.summaries[0] || null;

  const activeFlashcards = state.flashcards.filter(f => !state.activeNoteId || f.noteId === state.activeNoteId);
  const activeQuizzes = state.quizzes;
  const activeStudyPlan = state.studyPlans[0] || null;

  return (
    <div className="w-full h-screen overflow-hidden bg-black text-white selection:bg-indigo-500 selection:text-white font-sans-ui">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 liquid-glass border border-white/20 text-white px-5 py-3 rounded-full shadow-2xl backdrop-blur-xl flex items-center gap-3 animate-fade-in text-xs sm:text-sm font-sans-ui">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Fullscreen Cinematic Hero Section with Integrated Navbar Feature Tabs */}
      <HeroSection
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        selectedProvider={state.selectedProvider}
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
        workspaceOpen={workspaceOpen}
        onToggleWorkspace={setWorkspaceOpen}
      >
        {activeTab === 'upload' && (
          <NoteUploader onProcessNotes={handleProcessNotes} isLoading={isProcessing} />
        )}

        {activeTab === 'summary' && (
          <SummaryView
            summary={activeSummary}
            isBookmarked={activeSummary ? state.bookmarkedIds.includes(activeSummary.id) : false}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardViewer
            flashcards={activeFlashcards}
            onToggleMastery={handleToggleMastery}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView quizzes={activeQuizzes} />
        )}

        {activeTab === 'planner' && (
          <StudyPlanner
            studyPlan={activeStudyPlan}
            onToggleTaskCompletion={handleToggleTaskCompletion}
          />
        )}

        {activeTab === 'analytics' && (
          <ProgressTracker state={state} onResetData={handleResetData} />
        )}
      </HeroSection>

      {/* API Key Modal */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        apiKey={state.apiKey}
        provider={state.selectedProvider}
        onSaveKey={handleSaveApiKey}
      />
    </div>
  );
}

export default App;
