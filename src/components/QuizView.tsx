import React, { useState } from 'react';
import type { QuizQuestion } from '../types';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw, Award, ArrowRight, BookOpen, Sparkles } from 'lucide-react';

interface QuizViewProps {
  quizzes: QuizQuestion[];
}

export const QuizView: React.FC<QuizViewProps> = ({ quizzes }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  if (!quizzes || quizzes.length === 0) {
    return (
      <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-12 text-center text-white font-sans-ui border border-white/20">
        <HelpCircle className="w-12 h-12 text-white/70 mx-auto mb-3" />
        <p className="text-2xl text-white font-serif font-bold">No Quizzes Generated Yet</p>
        <p className="text-sm text-white/80 font-medium mt-1">Upload lecture notes to auto-generate multiple-choice test questions.</p>
      </div>
    );
  }

  const currentQ = quizzes[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null) return;

    setSelectedOption(idx);
    setAnsweredCount(prev => prev + 1);

    if (idx === currentQ.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < quizzes.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setAnsweredCount(0);
    setIsCompleted(false);
  };

  if (isCompleted) {
    const percentage = Math.round((score / quizzes.length) * 100);
    return (
      <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-8 sm:p-12 text-center space-y-6 font-sans-ui shadow-[0_0_60px_rgba(0,0,0,0.8)] border border-white/20">
        <Award className="w-16 h-16 text-amber-300 mx-auto animate-bounce" />
        <div>
          <h2 className="text-4xl font-serif font-bold text-white">Quiz Completed!</h2>
          <p className="text-base text-white/90 font-medium mt-1">Here is your self-assessment score breakdown.</p>
        </div>

        <div className="inline-block liquid-glass border border-white/30 px-10 py-8 rounded-3xl">
          <p className="text-5xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-white to-cyan-200">
            {percentage}%
          </p>
          <p className="text-base font-bold text-white mt-3">
            You scored {score} out of {quizzes.length} questions correctly.
          </p>
        </div>

        <div className="pt-4 flex justify-center">
          <button
            onClick={handleRestart}
            className="bg-white text-black font-sans-ui px-8 py-3.5 rounded-full font-bold text-sm flex items-center gap-2 shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:bg-white/95 transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4" /> Retake Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-8 sm:p-10 shadow-[0_0_60px_rgba(0,0,0,0.8)] border border-white/20 space-y-6 font-sans-ui">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/15">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans-ui tracking-widest uppercase font-bold text-amber-300 mb-1">
            <Sparkles className="w-4 h-4" /> Multiple Choice Quiz Testing
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">Question {currentIndex + 1} of {quizzes.length}</h2>
        </div>

        <div className="text-right">
          <span className="text-xs font-bold text-white uppercase tracking-widest block">Current Score</span>
          <span className="text-xl font-extrabold text-amber-300">{score} / {answeredCount}</span>
        </div>
      </div>

      {/* Question Text */}
      <div className="liquid-glass rounded-2xl p-6 sm:p-8 border border-white/20">
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-white leading-relaxed">
          {currentQ.question}
        </h3>
      </div>

      {/* Option Choices */}
      <div className="space-y-3">
        {currentQ.options.map((option, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrect = idx === currentQ.correctIndex;
          const hasAnswered = selectedOption !== null;

          let btnStyle = 'liquid-glass border-white/20 text-white font-medium hover:border-white/40 hover:bg-white/10';

          if (hasAnswered) {
            if (isCorrect) {
              btnStyle = 'bg-emerald-500/30 border-emerald-400/60 text-emerald-100 font-bold';
            } else if (isSelected) {
              btnStyle = 'bg-rose-500/30 border-rose-400/60 text-rose-100 font-bold';
            } else {
              btnStyle = 'liquid-glass border-white/10 text-white/40 opacity-40';
            }
          }

          return (
            <button
              key={idx}
              disabled={hasAnswered}
              onClick={() => handleSelectOption(idx)}
              className={`w-full p-4 sm:p-5 rounded-2xl border text-left text-base sm:text-lg transition-all flex items-center justify-between gap-4 ${btnStyle}`}
            >
              <span className="flex items-center gap-3.5">
                <span className="w-7 h-7 rounded-full liquid-glass flex items-center justify-center text-xs font-extrabold text-white shrink-0 border border-white/30">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{option}</span>
              </span>

              {hasAnswered && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />}
              {hasAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-rose-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Explanation Banner */}
      {selectedOption !== null && (
        <div className="liquid-glass border border-white/25 rounded-2xl p-6 space-y-2 text-base text-white font-medium">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-widest">
            <BookOpen className="w-4 h-4" /> Explanation & Insight
          </div>
          <p className="leading-relaxed text-sm sm:text-base text-white/95 font-medium">{currentQ.explanation}</p>
        </div>
      )}

      {/* Next Question CTA */}
      {selectedOption !== null && (
        <div className="pt-2 flex justify-end">
          <button
            onClick={handleNext}
            className="bg-white text-black font-sans-ui px-8 py-3.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:bg-white/95 transition-all active:scale-95"
          >
            <span>{currentIndex + 1 < quizzes.length ? 'Next Question' : 'View Final Results'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
