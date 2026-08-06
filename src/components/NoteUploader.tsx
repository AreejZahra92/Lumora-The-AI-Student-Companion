import React, { useState, useRef } from 'react';
import { Upload, Sparkles, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

interface NoteUploaderProps {
  onProcessNotes: (title: string, rawText: string, examDate?: string, dailyHours?: number) => Promise<void>;
  isLoading: boolean;
}

export const NoteUploader: React.FC<NoteUploaderProps> = ({ onProcessNotes, isLoading }) => {
  const [title, setTitle] = useState('');
  const [rawText, setRawText] = useState('');
  const [examDate, setExamDate] = useState('');
  const [dailyHours, setDailyHours] = useState(2);
  const [errorMessage, setErrorMessage] = useState('');
  const [fileName, setFileName] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setErrorMessage('');
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage('File size exceeds 10MB limit. Upload a smaller document or paste text directly.');
      return;
    }

    setFileName(file.name);
    if (!title) {
      setTitle(file.name.replace(/\.[^/.]+$/, ''));
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text) {
        setRawText(text);
      } else {
        setErrorMessage(`Loaded ${file.name}. Please verify or paste the text content if needed.`);
      }
    };
    reader.onerror = () => {
      setErrorMessage('Failed to read file contents.');
    };
    reader.readAsText(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const triggerFileExplorer = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!title.trim()) {
      setErrorMessage('Please enter a title for your study topic.');
      return;
    }

    if (!rawText.trim() || rawText.trim().length < 20) {
      setErrorMessage('Please provide lecture notes with at least 20 characters.');
      return;
    }

    try {
      await onProcessNotes(title, rawText, examDate, dailyHours);
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while processing notes.');
    }
  };

  const loadSampleNotes = () => {
    setTitle('Quantum Mechanics & Wave Duality');
    setRawText(`Quantum mechanics is a fundamental theory in physics that provides a description of the physical properties of nature at the scale of atoms and subatomic particles. It is the foundation of all quantum physics including quantum chemistry, quantum field theory, quantum technology, and quantum information science.

Key principles include Wave-Particle Duality: Light and matter exhibit behaviors of both waves and particles. The Heisenberg Uncertainty Principle dictates that certain pairs of physical properties, like position and momentum, cannot both be known to arbitrary precision. Schrödinger's Wave Equation calculates the wavefunction of a quantum-mechanical system over time.`);
    setExamDate('2026-08-20');
    setDailyHours(3);
    setFileName('quantum_physics_lecture.txt');
    setErrorMessage('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto liquid-glass rounded-3xl p-8 sm:p-10 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-sans-ui tracking-widest uppercase font-medium text-amber-300 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Note Ingestion Pipeline
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white leading-tight">
            Upload & Process Lecture Notes
          </h2>
          <p className="text-sm font-sans-ui text-white/80 mt-1 max-w-lg">
            Convert dense lecture notes or documents into summaries, active recall flashcards, and exam quizzes.
          </p>
        </div>

        <button
          type="button"
          onClick={loadSampleNotes}
          className="liquid-glass rounded-full px-5 py-2 text-xs font-sans-ui text-white hover:bg-white/10 transition-all shadow-md shrink-0 self-start sm:self-auto border border-white/20 cursor-pointer"
        >
          Load Demo Notes
        </button>
      </div>

      {errorMessage && (
        <div className="mb-6 liquid-glass border border-rose-500/40 rounded-2xl p-4 flex items-center gap-3 text-rose-200 text-xs sm:text-sm font-sans-ui bg-rose-500/10">
          <AlertCircle className="w-5 h-5 shrink-0 text-rose-300" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 font-sans-ui">
        {/* Title Input */}
        <div>
          <label htmlFor="note-title" className="block text-xs font-medium text-white/90 uppercase tracking-widest mb-2">
            Study Topic / Note Title *
          </label>
          <div className="liquid-glass rounded-2xl p-1 border border-white/15">
            <input
              id="note-title"
              type="text"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="e.g. Organic Chemistry — Reaction Mechanisms"
              className="w-full bg-transparent px-5 py-3 text-sm sm:text-base text-white placeholder-white/50 focus:outline-none"
            />
          </div>
        </div>

        {/* File Upload Dropzone */}
        <div>
          <label className="block text-xs font-medium text-white/90 uppercase tracking-widest mb-2">
            Upload Document (PDF, TXT, MD, DOCX, Any Lecture File)
          </label>
          
          <div
            onClick={triggerFileExplorer}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative liquid-glass rounded-3xl p-8 text-center transition-all cursor-pointer group border ${
              isDragOver
                ? 'bg-white/20 border-white/60 scale-[1.01]'
                : 'border-white/15 hover:bg-white/10 hover:border-white/30'
            }`}
          >
            {/* Hidden File Input supporting all lecture file types */}
            <input
              ref={fileInputRef}
              type="file"
              accept="*/*"
              onChange={handleFileUpload}
              className="hidden"
              aria-label="Upload lecture file"
            />

            <div className="flex flex-col items-center justify-center space-y-3 pointer-events-none">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerFileExplorer();
                }}
                className="p-4 rounded-full liquid-glass text-white border border-white/30 group-hover:scale-110 transition-transform pointer-events-auto cursor-pointer"
                aria-label="Open file explorer"
              >
                <Upload className="w-6 h-6 text-white" />
              </button>

              <div>
                <p className="text-sm font-semibold text-white">
                  {fileName ? (
                    <span className="text-amber-300 font-bold flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {fileName}
                    </span>
                  ) : (
                    'Click upload icon or drag & drop any lecture file'
                  )}
                </p>
                <p className="text-xs text-white/70 mt-1">Supports PDF, TXT, MD, DOCX and plain text up to 10MB</p>
              </div>
            </div>
          </div>
        </div>

        {/* Text Area Input */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="raw-notes" className="text-xs font-medium text-white/90 uppercase tracking-widest">
              Or Paste Lecture Text Directly *
            </label>
            <span className="text-xs text-white/60">{rawText.length} characters</span>
          </div>
          <div className="liquid-glass rounded-3xl p-1 border border-white/15">
            <textarea
              id="raw-notes"
              rows={6}
              value={rawText}
              onChange={e => setRawText(e.target.value)}
              placeholder="Paste raw lecture content, textbook chapters, or study outlines here..."
              className="w-full bg-transparent p-5 text-sm sm:text-base font-normal text-white placeholder-white/50 focus:outline-none leading-relaxed font-sans-ui"
            />
          </div>
        </div>

        {/* Exam Date & Daily Hours */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="exam-date" className="block text-xs font-medium text-white/90 uppercase tracking-widest mb-2">
              Target Exam Date (Optional)
            </label>
            <div className="liquid-glass rounded-2xl p-1 border border-white/15">
              <input
                id="exam-date"
                type="date"
                value={examDate}
                onChange={e => setExamDate(e.target.value)}
                className="w-full bg-transparent px-4 py-3 text-sm font-normal text-white focus:outline-none border-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="daily-hours" className="block text-xs font-medium text-white/90 uppercase tracking-widest mb-2">
              Daily Available Hours
            </label>
            <div className="liquid-glass rounded-2xl p-1 border border-white/15">
              <select
                id="daily-hours"
                value={dailyHours}
                onChange={e => setDailyHours(Number(e.target.value))}
                className="w-full bg-transparent px-4 py-3 text-sm font-normal text-white focus:outline-none border-none [&>option]:bg-slate-950 [&>option]:text-white"
              >
                <option value={1}>1 Hour / Day (Light)</option>
                <option value={2}>2 Hours / Day (Standard)</option>
                <option value={3}>3 Hours / Day (Intensive)</option>
                <option value={4}>4+ Hours / Day (Sprint)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action CTA Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-white text-black font-sans-ui py-4 rounded-full font-semibold text-sm shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:bg-white/90 transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                <span>Processing Notes & Building Study Assets...</span>
              </>
            ) : (
              <>
                <span>Generate Summaries, Flashcards & Quiz</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
