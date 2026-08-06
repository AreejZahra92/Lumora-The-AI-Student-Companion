import React from 'react';
import type { AppState } from '../types';
import { BookOpen, Layers, HelpCircle, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';

interface ProgressTrackerProps {
  state: AppState;
  onResetData: () => void;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({ state, onResetData }) => {
  const notesCount = state.notes.length;
  const flashcardCount = state.flashcards.length;
  const masteredFlashcards = state.flashcards.filter(f => f.mastered).length;
  const flashcardMasteryRate = flashcardCount > 0 ? Math.round((masteredFlashcards / flashcardCount) * 100) : 0;

  const totalQuizzes = state.quizzes.length;
  const bookmarkedCount = state.bookmarkedIds.length;

  return (
    <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-8 sm:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] space-y-8 font-sans-ui">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans-ui tracking-widest uppercase text-amber-300/90 mb-1">
            <Sparkles className="w-3.5 h-3.5" /> Analytics & Memory Retention
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-white">Study Progress Dashboard</h2>
        </div>

        <button
          onClick={onResetData}
          className="liquid-glass text-xs font-medium text-rose-300 hover:text-rose-200 px-4 py-2 rounded-full border border-rose-500/30 hover:bg-rose-500/10 transition-all flex items-center gap-2 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Demo Data
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Notes Processed */}
        <div className="liquid-glass rounded-2xl p-6 space-y-3 border border-white/10">
          <div className="flex items-center justify-between text-indigo-300">
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-widest font-bold liquid-glass px-2.5 py-0.5 rounded-full border border-white/10">
              Ingested
            </span>
          </div>
          <p className="text-4xl font-serif text-white">{notesCount}</p>
          <p className="text-xs text-white/60">Lecture Note Topics</p>
        </div>

        {/* Flashcards Mastered */}
        <div className="liquid-glass rounded-2xl p-6 space-y-3 border border-white/10">
          <div className="flex items-center justify-between text-emerald-400">
            <Layers className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-widest font-bold liquid-glass px-2.5 py-0.5 rounded-full border border-emerald-500/30 text-emerald-300">
              {flashcardMasteryRate}% Rate
            </span>
          </div>
          <p className="text-4xl font-serif text-white">{masteredFlashcards} / {flashcardCount}</p>
          <p className="text-xs text-white/60">Flashcards Mastered</p>
        </div>

        {/* Quizzes Available */}
        <div className="liquid-glass rounded-2xl p-6 space-y-3 border border-white/10">
          <div className="flex items-center justify-between text-cyan-300">
            <HelpCircle className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-widest font-bold liquid-glass px-2.5 py-0.5 rounded-full border border-white/10">
              MCQs
            </span>
          </div>
          <p className="text-4xl font-serif text-white">{totalQuizzes}</p>
          <p className="text-xs text-white/60">Generated Quiz Questions</p>
        </div>

        {/* Bookmarks */}
        <div className="liquid-glass rounded-2xl p-6 space-y-3 border border-white/10">
          <div className="flex items-center justify-between text-amber-300">
            <Sparkles className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-widest font-bold liquid-glass px-2.5 py-0.5 rounded-full border border-white/10">
              Saved
            </span>
          </div>
          <p className="text-4xl font-serif text-white">{bookmarkedCount}</p>
          <p className="text-xs text-white/60">Bookmarked Summaries</p>
        </div>
      </div>

      {/* Retention Bar */}
      <div className="liquid-glass rounded-2xl p-6 space-y-3 border border-white/10">
        <div className="flex items-center justify-between text-xs font-semibold text-white/80">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Active Recall Retention Score
          </span>
          <span className="text-emerald-400 font-bold">{flashcardMasteryRate}%</span>
        </div>
        <div className="w-full h-3 liquid-glass rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 transition-all duration-500 rounded-full"
            style={{ width: `${flashcardMasteryRate}%` }}
          />
        </div>
        <p className="text-xs text-white/50">
          Daily flashcard active recall and self-testing increases retention scores up to 95%+.
        </p>
      </div>
    </div>
  );
};
