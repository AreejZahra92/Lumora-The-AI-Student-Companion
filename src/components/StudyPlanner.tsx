import React from 'react';
import type { StudyPlan } from '../types';
import { Calendar, Clock, CheckSquare, Square, Flag, Sparkles } from 'lucide-react';

interface StudyPlannerProps {
  studyPlan: StudyPlan | null;
  onToggleTaskCompletion: (planId: string, dayNum: number) => void;
}

export const StudyPlanner: React.FC<StudyPlannerProps> = ({ studyPlan, onToggleTaskCompletion }) => {
  if (!studyPlan) {
    return (
      <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-12 text-center text-white/70 font-sans-ui">
        <Calendar className="w-12 h-12 text-white/40 mx-auto mb-3" />
        <p className="text-xl text-white font-serif">No Study Plan Active</p>
        <p className="text-xs text-white/50 mt-1">Provide an exam date and process lecture notes to construct a study schedule.</p>
      </div>
    );
  }

  const completedDays = studyPlan.schedule.filter(d => d.completed).length;
  const progressPercent = Math.round((completedDays / studyPlan.schedule.length) * 100);

  return (
    <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-8 sm:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] space-y-8 font-sans-ui">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans-ui tracking-widest uppercase text-amber-300/90 mb-1">
            <Sparkles className="w-3.5 h-3.5" /> Personalized Study Schedule
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-white">Plan for {studyPlan.noteTitle}</h2>
        </div>

        <div className="flex items-center gap-3 liquid-glass px-4 py-2 rounded-full text-xs">
          <div className="flex items-center gap-1.5 text-white/80">
            <Flag className="w-3.5 h-3.5 text-amber-300" />
            <span>Target Exam: <strong>{studyPlan.examDate}</strong></span>
          </div>
          <span className="text-white/30">|</span>
          <div className="flex items-center gap-1.5 text-white/80">
            <Clock className="w-3.5 h-3.5 text-cyan-300" />
            <span>{studyPlan.dailyHours} hrs/day</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-white/70">
          <span>Schedule Completion</span>
          <span className="text-amber-300">{completedDays} of {studyPlan.schedule.length} Days Completed ({progressPercent}%)</span>
        </div>
        <div className="w-full h-3 liquid-glass rounded-full overflow-hidden border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-amber-300 via-white to-cyan-300 transition-all duration-500 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Day by Day Schedule */}
      <div className="space-y-4">
        {studyPlan.schedule.map(dayItem => (
          <div
            key={dayItem.day}
            className={`liquid-glass rounded-2xl p-6 transition-all border ${
              dayItem.completed
                ? 'border-emerald-500/30 text-white/50'
                : 'border-white/10 text-white'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onToggleTaskCompletion(studyPlan.id, dayItem.day)}
                  className="text-white/60 hover:text-emerald-400 transition-colors"
                  aria-label={`Toggle completion for Day ${dayItem.day}`}
                >
                  {dayItem.completed ? (
                    <CheckSquare className="w-6 h-6 text-emerald-400" />
                  ) : (
                    <Square className="w-6 h-6 text-white/30" />
                  )}
                </button>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                      Day {dayItem.day} • {dayItem.dateStr}
                    </span>
                    <span className="text-[10px] liquid-glass px-2.5 py-0.5 rounded-full text-white/70 border border-white/10">
                      ~{dayItem.estimatedMinutes} min
                    </span>
                  </div>
                  <h3 className={`text-lg font-serif mt-1 ${dayItem.completed ? 'line-through text-white/40' : 'text-white'}`}>
                    {dayItem.focusArea}
                  </h3>
                </div>
              </div>
            </div>

            {/* Subtasks */}
            <ul className="pl-9 space-y-2 text-xs sm:text-sm text-white/80">
              {dayItem.tasks.map((task, tIdx) => (
                <li key={tIdx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0" />
                  <span className={dayItem.completed ? 'line-through text-white/40' : ''}>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
