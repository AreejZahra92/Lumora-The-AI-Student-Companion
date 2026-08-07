import React, { useState, useEffect } from 'react';
import type { Flashcard } from '../types';
import { Layers, RotateCw, ChevronLeft, ChevronRight, CheckCircle2, XCircle, Sparkles, HelpCircle } from 'lucide-react';

interface FlashcardViewerProps {
  flashcards: Flashcard[];
  onToggleMastery: (id: string) => void;
}

export const FlashcardViewer: React.FC<FlashcardViewerProps> = ({ flashcards, onToggleMastery }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setIsFlipped(prev => !prev);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, flashcards.length]);

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-12 text-center text-white font-sans-ui border border-white/20">
        <Layers className="w-12 h-12 text-white/70 mx-auto mb-3" />
        <p className="text-2xl text-white font-serif font-bold">No Flashcards Available</p>
        <p className="text-sm text-white/80 font-medium mt-1">Upload lecture notes to auto-generate 3D active recall cards.</p>
      </div>
    );
  }

  const currentCard = flashcards[currentIndex];
  const masteredCount = flashcards.filter(c => c.mastered).length;
  const progressPercent = Math.round((masteredCount / flashcards.length) * 100);

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex(prev => (prev - 1 + flashcards.length) % flashcards.length);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 font-sans-ui">
      {/* Header & Mastery Bar */}
      <div className="liquid-glass rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/20">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans-ui tracking-widest uppercase font-bold text-amber-300 mb-1">
            <Sparkles className="w-4 h-4" /> Interactive Active Recall
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white flex items-center gap-2">
            <Layers className="w-6 h-6 text-indigo-300" />
            Flashcard Deck ({currentIndex + 1} / {flashcards.length})
          </h2>
        </div>

        {/* Mastery Pill */}
        <div className="liquid-glass px-5 py-2.5 rounded-full flex items-center gap-4 border border-white/20">
          <div className="text-right">
            <p className="text-[10px] font-bold text-white uppercase tracking-widest">Mastery Rate</p>
            <p className="text-sm font-extrabold text-emerald-400">{masteredCount} of {flashcards.length} ({progressPercent}%)</p>
          </div>
          <div className="w-10 h-10 relative flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="3" className="text-white/20" fill="transparent" />
              <circle
                cx="20"
                cy="20"
                r="15"
                stroke="currentColor"
                strokeWidth="3"
                className="text-emerald-400 transition-all duration-500"
                fill="transparent"
                strokeDasharray={94}
                strokeDashoffset={94 - (94 * progressPercent) / 100}
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 3D Flip Card Container */}
      <div
        className="w-full min-h-[320px] sm:min-h-[380px] perspective-1000 cursor-pointer focus:outline-none"
        onClick={() => setIsFlipped(!isFlipped)}
        tabIndex={0}
        role="button"
        aria-label={`Flashcard: ${isFlipped ? 'Showing Answer' : 'Showing Question'}. Press Space to flip.`}
      >
        <div
          className={`relative w-full min-h-[320px] sm:min-h-[380px] transform-style-3d transition-transform duration-500 ease-in-out ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Card Front (Question) */}
          <div className="absolute inset-0 w-full h-full backface-hidden liquid-glass rounded-3xl p-6 sm:p-12 flex flex-col justify-between shadow-[0_0_60px_rgba(0,0,0,0.8)] border border-white/25">
            <div className="flex items-center justify-between text-xs text-white">
              <span className="liquid-glass px-3 sm:px-4 py-1 rounded-full text-indigo-200 border border-white/25 font-bold text-[10px] sm:text-xs">
                {currentCard.chapter}
              </span>
              <span className="flex items-center gap-1.5 text-white font-medium text-[10px] sm:text-xs">
                <HelpCircle className="w-3.5 h-3.5 text-amber-300" /> Tap to Flip
              </span>
            </div>

            <div className="my-auto text-center py-4">
              <h3 className="text-xl sm:text-4xl font-serif font-bold text-white leading-relaxed">
                {currentCard.question}
              </h3>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/20 text-[10px] sm:text-xs font-semibold text-white">
              <span>Active Recall Question</span>
              <span className="flex items-center gap-1.5 text-amber-300 font-bold">
                <RotateCw className="w-3.5 h-3.5" /> Tap to Flip Answer
              </span>
            </div>
          </div>

          {/* Card Back (Answer) */}
          <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 liquid-glass rounded-3xl p-6 sm:p-12 flex flex-col justify-between shadow-[0_0_60px_rgba(0,0,0,0.8)] border border-indigo-400/50">
            <div className="flex items-center justify-between text-xs text-indigo-200">
              <span className="liquid-glass px-3 sm:px-4 py-1 rounded-full text-amber-300 border border-white/25 font-bold text-[10px] sm:text-xs">
                Answer & Explanation
              </span>
              <span className="text-white font-medium text-[10px] sm:text-xs">Tap to Flip back</span>
            </div>

            <div className="my-auto py-4">
              <p className="text-base sm:text-2xl text-white font-medium leading-relaxed font-sans-ui">
                {currentCard.answer}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/20 text-[10px] sm:text-xs font-semibold text-white">
              <span>Explanation Card</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Memory Strengthened
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation & Mastery Controls */}
      <div className="liquid-glass rounded-3xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/20">
        {/* Navigation Arrows */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full liquid-glass text-white hover:bg-white/20 transition-all active:scale-95 border border-white/25"
            aria-label="Previous Flashcard"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          <span className="text-xs font-bold text-white px-4">
            Card {currentIndex + 1} of {flashcards.length}
          </span>

          <button
            onClick={handleNext}
            className="p-3 rounded-full liquid-glass text-white hover:bg-white/20 transition-all active:scale-95 border border-white/25"
            aria-label="Next Flashcard"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Mastery Toggle */}
        <button
          onClick={() => onToggleMastery(currentCard.id)}
          className={`px-6 py-2.5 rounded-full border text-xs font-bold flex items-center gap-2 transition-all active:scale-95 ${
            currentCard.mastered
              ? 'bg-emerald-500/30 text-emerald-200 border-emerald-400/60 hover:bg-emerald-500/40'
              : 'liquid-glass text-white border-white/30 hover:border-emerald-400/50 hover:bg-white/10'
          }`}
        >
          {currentCard.mastered ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Mastered (Click to Reset)</span>
            </>
          ) : (
            <>
              <XCircle className="w-4 h-4 text-white/60" />
              <span>Mark as Mastered</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
