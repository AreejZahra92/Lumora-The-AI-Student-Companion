import React, { useState } from 'react';
import type { ChapterSummary } from '../types';
import { BookOpen, Bookmark, CheckCircle, AlertTriangle, ShieldAlert, Copy, Sparkles } from 'lucide-react';

interface SummaryViewProps {
  summary: ChapterSummary | null;
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

export const SummaryView: React.FC<SummaryViewProps> = ({ summary, isBookmarked, onToggleBookmark }) => {
  const [copied, setCopied] = useState(false);

  if (!summary) {
    return (
      <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-12 text-center text-white/80 font-sans-ui">
        <BookOpen className="w-12 h-12 text-white/50 mx-auto mb-3" />
        <p className="text-xl text-white font-serif font-normal">No Active Summary Selected</p>
        <p className="text-xs text-white/60 font-normal mt-1">Upload or process lecture notes to view executive chapter summaries.</p>
      </div>
    );
  }

  const handleCopy = () => {
    const textToCopy = `${summary.title}\n\nOVERVIEW:\n${summary.overview}\n\nKEY TAKEAWAYS:\n${summary.keyPoints.join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPriorityBadge = (priority: 'critical' | 'high' | 'medium') => {
    switch (priority) {
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-normal px-3 py-1 rounded-full bg-rose-500/20 text-white border border-rose-400/40 backdrop-blur-md">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-300" /> Critical Exam Topic
          </span>
        );
      case 'high':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-normal px-3 py-1 rounded-full bg-amber-500/20 text-white border border-amber-400/40 backdrop-blur-md">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-300" /> High Yield
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-normal px-3 py-1 rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-md">
            Core Concept
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-8 sm:p-10 shadow-2xl space-y-8 font-sans-ui">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans-ui tracking-widest uppercase font-medium text-amber-300 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Chapter Executive Summary
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white leading-tight">{summary.title}</h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onToggleBookmark(summary.id)}
            className={`liquid-glass px-4 py-2 rounded-full border transition-all flex items-center gap-2 text-xs font-normal ${
              isBookmarked
                ? 'bg-amber-500/20 text-amber-200 border-amber-300/60'
                : 'text-white/90 border-white/20 hover:bg-white/10'
            }`}
            aria-label={isBookmarked ? 'Remove Bookmark' : 'Bookmark Summary'}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-300 text-amber-300' : 'text-white/80'}`} />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>

          <button
            onClick={handleCopy}
            className="liquid-glass px-4 py-2 rounded-full border border-white/20 text-white/90 hover:bg-white/10 transition-all flex items-center gap-2 text-xs font-normal"
            aria-label="Copy summary to clipboard"
          >
            <Copy className="w-3.5 h-3.5 text-white/80" />
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Executive Overview */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-widest font-medium text-white/70">Executive Overview</h3>
        <div className="liquid-glass rounded-2xl p-6 text-sm sm:text-base font-normal text-white/90 leading-relaxed border border-white/15">
          {summary.overview}
        </div>
      </div>

      {/* High-Yield Topics Priority Badges */}
      <div className="space-y-4">
        <h3 className="text-xs uppercase tracking-widest font-medium text-white/70">High-Yield Priority Exam Topics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {summary.importantTopics.map((topic, idx) => (
            <div
              key={idx}
              className="liquid-glass rounded-2xl p-5 flex flex-col justify-between space-y-3 border border-white/15 hover:border-white/30 transition-all"
            >
              <div>
                <div className="mb-3">{getPriorityBadge(topic.priority)}</div>
                <h4 className="text-xl font-serif font-normal text-white mb-1.5">{topic.name}</h4>
                <p className="text-xs sm:text-sm font-normal text-white/80 leading-relaxed font-sans-ui">{topic.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Takeaways */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-widest font-medium text-white/70">Key Chapter Bullet Points</h3>
        <ul className="space-y-3">
          {summary.keyPoints.map((point, idx) => (
            <li
              key={idx}
              className="liquid-glass rounded-2xl p-5 flex items-start gap-4 text-sm sm:text-base font-normal text-white/90 border border-white/15"
            >
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
