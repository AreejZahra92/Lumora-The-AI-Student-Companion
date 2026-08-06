import React, { useState } from 'react';
import { Key, X, Check, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  provider: 'fallback' | 'anthropic' | 'openai';
  onSaveKey: (key: string, provider: 'fallback' | 'anthropic' | 'openai') => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  onClose,
  apiKey,
  provider,
  onSaveKey
}) => {
  const [inputKey, setInputKey] = useState(apiKey);
  const [selectedProvider, setSelectedProvider] = useState<'fallback' | 'anthropic' | 'openai'>(provider);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveKey(inputKey.trim(), selectedProvider);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 font-sans-ui">
      <div className="liquid-glass rounded-3xl p-8 max-w-lg w-full shadow-2xl relative border border-white/20">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full liquid-glass border border-white/20 transition-all cursor-pointer"
          aria-label="Close settings"
        >
          <X className="w-4 h-4 text-white" />
        </button>

        <div className="flex items-center gap-3.5 mb-6">
          <div className="p-3 rounded-full liquid-glass text-white border border-white/20">
            <Key className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-serif font-normal text-white">AI Engine Configuration</h3>
            <p className="text-xs font-normal text-white/80">Configure real LLM provider or built-in fallback</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Provider Selection */}
          <div>
            <label className="block text-xs font-medium text-white/90 uppercase tracking-widest mb-2.5">
              Select AI Engine Model
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedProvider('fallback')}
                className={`p-3.5 rounded-2xl border text-xs font-semibold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  selectedProvider === 'fallback'
                    ? 'bg-white text-black border-white shadow-md'
                    : 'liquid-glass text-white border-white/15 hover:border-white/35 hover:bg-white/10'
                }`}
              >
                <Sparkles className={`w-4 h-4 ${selectedProvider === 'fallback' ? 'text-black' : 'text-white'}`} />
                <span>Smart Built-in</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedProvider('anthropic')}
                className={`p-3.5 rounded-2xl border text-xs font-semibold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  selectedProvider === 'anthropic'
                    ? 'bg-white text-black border-white shadow-md'
                    : 'liquid-glass text-white border-white/15 hover:border-white/35 hover:bg-white/10'
                }`}
              >
                <ShieldCheck className={`w-4 h-4 ${selectedProvider === 'anthropic' ? 'text-black' : 'text-white'}`} />
                <span>Claude API</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedProvider('openai')}
                className={`p-3.5 rounded-2xl border text-xs font-semibold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  selectedProvider === 'openai'
                    ? 'bg-white text-black border-white shadow-md'
                    : 'liquid-glass text-white border-white/15 hover:border-white/35 hover:bg-white/10'
                }`}
              >
                <ShieldCheck className={`w-4 h-4 ${selectedProvider === 'openai' ? 'text-black' : 'text-white'}`} />
                <span>OpenAI API</span>
              </button>
            </div>
          </div>

          {/* Key Input */}
          {selectedProvider !== 'fallback' && (
            <div>
              <label htmlFor="api-key-input" className="block text-xs font-medium text-white/90 uppercase tracking-widest mb-2">
                API Key for {selectedProvider === 'anthropic' ? 'Claude' : 'OpenAI'}
              </label>
              <div className="liquid-glass rounded-2xl p-1 border border-white/20">
                <input
                  id="api-key-input"
                  type="password"
                  value={inputKey}
                  onChange={e => setInputKey(e.target.value)}
                  placeholder={selectedProvider === 'anthropic' ? 'sk-ant-api03-...' : 'sk-proj-...'}
                  className="w-full bg-transparent px-4 py-3 text-sm text-white focus:outline-none font-mono placeholder-white/50"
                />
              </div>
              <p className="text-xs text-white/80 mt-2 flex items-center gap-1.5 font-normal">
                <AlertCircle className="w-3.5 h-3.5 text-white/70" /> Key is saved locally in browser storage and never stored on server.
              </p>
            </div>
          )}

          {selectedProvider === 'fallback' && (
            <div className="liquid-glass border border-white/20 rounded-2xl p-4 text-xs text-white/90 leading-relaxed font-normal">
              <span className="font-semibold text-white">Built-in Engine Active:</span> Lumora parses notes, generates flashcards, creates quizzes, and builds study schedules locally without requiring external API keys.
            </div>
          )}

          {/* Actions */}
          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-white/20 text-white text-xs font-medium hover:bg-white/10 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-white text-black font-sans-ui px-6 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:bg-white/90 transition-all active:scale-95 cursor-pointer"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" /> Saved!
                </>
              ) : (
                'Save Settings'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
