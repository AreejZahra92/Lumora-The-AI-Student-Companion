import React, { useState, useRef } from 'react';
import { Menu, X, ArrowRight, Sparkles, BookOpen, Layers, HelpCircle, Calendar, BarChart3, Key } from 'lucide-react';
import MeshText from './MeshText';

interface HeroSectionProps {
  activeTab: 'upload' | 'summary' | 'flashcards' | 'quiz' | 'planner' | 'analytics';
  onSelectTab: (tab: 'upload' | 'summary' | 'flashcards' | 'quiz' | 'planner' | 'analytics') => void;
  selectedProvider: string;
  onOpenApiKeyModal: () => void;
  workspaceOpen: boolean;
  onToggleWorkspace: (open: boolean) => void;
  children?: React.ReactNode;
}

const VIDEOS = [
  {
    id: 0,
    label: 'Golden Hour',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4'
  },
  {
    id: 1,
    label: 'Still Water',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4'
  },
  {
    id: 2,
    label: 'Deep Woods',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4'
  },
  {
    id: 3,
    label: 'Quiet Dawn',
    url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4'
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTab,
  onSelectTab,
  selectedProvider,
  onOpenApiKeyModal,
  workspaceOpen,
  onToggleWorkspace,
  children
}) => {
  const [activeVideo, setActiveVideo] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleVideoSwitch = (index: number) => {
    if (index === activeVideo || isTransitioning) return;

    setActiveVideo(index);
    setIsTransitioning(true);

    if (transitionTimer.current) {
      clearTimeout(transitionTimer.current);
    }

    transitionTimer.current = setTimeout(() => {
      setIsTransitioning(false);
    }, 1000);
  };



  const handleTabClick = (tab: 'upload' | 'summary' | 'flashcards' | 'quiz' | 'planner' | 'analytics') => {
    onSelectTab(tab);
    onToggleWorkspace(true);
  };

  // Dark mode trigger for Deep Woods (video index 2)
  const isDeepWoods = activeVideo === 2;
  const heroTextColorClass = isDeepWoods ? 'text-[#182C41]' : 'text-white';
  const heroSubtextColorClass = isDeepWoods ? 'text-[#182C41]/80' : 'text-white/80';

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex flex-col justify-between p-6 sm:p-10 select-none">
      {/* 1. Background Video Layer (Stack of 4 looping videos) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {VIDEOS.map((video, idx) => (
          <video
            key={video.id}
            src={video.url}
            autoPlay
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
              activeVideo === idx ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      {/* 2. Transparent PNG Overlay with continuous train-bob animation (z-index 1) */}
      <img
        src="https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png"
        alt="Lumora Overlay"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-[1] animate-train-bob"
      />

      {/* 3. Content Layer (z-index 2) */}
      <div className="relative z-[2] w-full h-full flex flex-col justify-between">
        
        {/* Navigation Top with Integrated AI Feature Tabs */}
        <header className="w-full flex items-center justify-between py-2">
          {/* Interactive WebGL Mesh Logo */}
          <div
            onClick={() => onToggleWorkspace(false)}
            className="w-36 h-12 sm:w-44 sm:h-14 cursor-pointer relative z-20 shrink-0 -my-2"
            title="Lumora Home"
          >
            <MeshText />
          </div>

          {/* Desktop AI Feature Nav Links Pill */}
          <nav className="hidden md:flex items-center space-x-1 liquid-glass rounded-full px-3 py-1.5 shadow-2xl border border-white/20">
            <button
              onClick={() => handleTabClick('upload')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                workspaceOpen && activeTab === 'upload'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> Note Processor
            </button>

            <button
              onClick={() => handleTabClick('summary')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                workspaceOpen && activeTab === 'summary'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Summary
            </button>

            <button
              onClick={() => handleTabClick('flashcards')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                workspaceOpen && activeTab === 'flashcards'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              <Layers className="w-3.5 h-3.5" /> Flashcard Studio
            </button>

            <button
              onClick={() => handleTabClick('quiz')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                workspaceOpen && activeTab === 'quiz'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" /> MCQ Quiz
            </button>

            <button
              onClick={() => handleTabClick('planner')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                workspaceOpen && activeTab === 'planner'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" /> Planner
            </button>

            <button
              onClick={() => handleTabClick('analytics')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                workspaceOpen && activeTab === 'analytics'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/90 hover:text-white hover:bg-white/10'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" /> Progress
            </button>

            <button
              onClick={onOpenApiKeyModal}
              className="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap text-white/90 hover:text-white transition-all flex items-center gap-1 border border-white/20 hover:border-white/40 hover:bg-white/10 ml-1"
            >
              <Key className="w-3 h-3 text-white" /> Model: {selectedProvider.toUpperCase()}
            </button>
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="liquid-glass rounded-full p-2.5 text-white flex items-center justify-center relative overflow-hidden transition-transform duration-300 active:scale-95"
            >
              <span
                className={`transition-all duration-300 transform ${
                  mobileMenuOpen ? 'rotate-90 scale-75 opacity-0 absolute' : 'rotate-0 scale-100 opacity-100'
                }`}
              >
                <Menu className="w-5 h-5" />
              </span>
              <span
                className={`transition-all duration-300 transform ${
                  mobileMenuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0 absolute'
                }`}
              >
                <X className="w-5 h-5" />
              </span>
            </button>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col justify-center items-center p-8 transition-opacity duration-300">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white liquid-glass p-3 rounded-full"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
            
            <nav className="flex flex-col items-center space-y-4 text-center">
              {[
                { label: 'Note Processor', id: 'upload', delay: '100ms' },
                { label: 'Summary', id: 'summary', delay: '150ms' },
                { label: 'Flashcard Studio', id: 'flashcards', delay: '200ms' },
                { label: 'MCQ Quiz', id: 'quiz', delay: '250ms' },
                { label: 'Study Planner', id: 'planner', delay: '300ms' },
                { label: 'Analytics', id: 'analytics', delay: '350ms' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleTabClick(item.id as any);
                  }}
                  style={{ transitionDelay: item.delay }}
                  className="text-white text-2xl font-serif hover:text-indigo-300 transition-all transform translate-y-0 duration-500 ease-out"
                >
                  {item.label}
                </button>
              ))}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenApiKeyModal();
                }}
                className="mt-4 bg-white/10 text-white border border-white/20 px-6 py-2 rounded-full text-xs font-semibold"
              >
                AI Model: {selectedProvider.toUpperCase()}
              </button>
            </nav>
          </div>
        )}

        {/* Workspace Panel Overlay OR Hero Content */}
        {workspaceOpen ? (
          <div className="flex-1 flex flex-col items-center justify-start pt-2 sm:pt-6 pb-12 relative z-30 overflow-y-auto max-h-[calc(100dvh-80px)] mt-2 sm:mt-4 scrollbar-none px-2">
            <div className="w-full max-w-4xl relative">
              <button
                onClick={() => onToggleWorkspace(false)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/80 hover:text-white p-2.5 rounded-full liquid-glass border border-white/20 transition-all shadow-md z-40 cursor-pointer hover:bg-white/20"
                aria-label="Close workspace"
                title="Close"
              >
                <X className="w-4 h-4 text-white" />
              </button>
              {children}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center my-auto px-4 py-6">
            {/* Main Heading */}
            <h1
              className={`font-serif text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] max-w-4xl tracking-tight mb-4 transition-colors duration-700 ${heroTextColorClass}`}
            >
              Clarity in an Endlessly <br /> Noisy Universe
            </h1>

            {/* Subtext */}
            <p
              className={`font-serif italic text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mb-8 tracking-wide transition-colors duration-700 ${heroSubtextColorClass}`}
            >
              Lumora — The AI Student Companion
            </p>

            {/* Single Standalone Start Button */}
          <div className="mb-8">
            <button
              onClick={() => {
                onSelectTab('upload');
                onToggleWorkspace(true);
              }}
              className="bg-white text-black font-sans-ui px-8 py-3 rounded-full text-sm font-bold shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:bg-white/95 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
            >
              <span>Start</span>
              <ArrowRight className="w-4 h-4 text-black" />
            </button>
          </div>

            {/* Video Switcher */}
            <div className="flex items-center gap-3 sm:gap-6 flex-wrap justify-center font-sans-ui text-xs sm:text-sm">
              {VIDEOS.map((v, idx) => {
                const isActive = activeVideo === idx;
                return (
                  <button
                    key={v.id}
                    onClick={() => handleVideoSwitch(idx)}
                    disabled={isTransitioning}
                    className={`pb-1 transition-all duration-300 font-medium ${
                      isActive
                        ? `border-b-2 border-white ${heroTextColorClass} opacity-100`
                        : `border-b-2 border-transparent ${heroTextColorClass} opacity-50 hover:opacity-80`
                    }`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
