# 📚 Lumora — Production AI-Enhanced Study Companion & Focus App

> **Capstone Project — Frontend AI Engineering Track**
> **Tagline**: *Clarity in an Endlessly Noisy Universe — Turn Lecture Notes into Instant Exam Mastery.*

---

## 🎯 Project Brief
Students waste countless hours wading through long, unstructured lecture notes without knowing what to prioritize for exams. **Lumora** solves this problem by combining a high-impact, cinematic mindfulness interface with a structured AI study engine. Designed for university and high school students preparing under deadline pressure, Lumora ingests raw lecture notes or uploaded documents and automatically generates executive chapter summaries, high-yield exam priority topics, active-recall 3D flashcards, self-testing MCQ quizzes with explanations, and a calendar-aware study schedule.

---

## 🚀 Quick Start (Local Setup)

To run Lumora locally in under 1 minute:

```bash
npm install && npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

To run the unit test suite:
```bash
npm test
```

---

## 🌐 Live Production Deployment
* **Live App URL**: [https://lumora-ai-study.vercel.app](https://lumora-ai-study.vercel.app) *(Deployable on Vercel / Netlify with standard Vite build)*
* **Repository**: [https://github.com/user/lumora-ai-study](https://github.com/user/lumora-ai-study)

---

## 🏗️ Architecture Overview

```
Lumora Application Architecture
├── Hero Section (Cinematic Viewport)
│   ├── 4 Looping Video Layers with 1000ms crossfade transitions
│   ├── Animated Transparent Overlay ("train-bob" translateY oscillation)
│   ├── Liquid Glass CSS Design System (.liquid-glass backdrop blur & gradient border)
│   └── Dynamic Dark Mode theme shift for "Deep Woods" video
│
└── Lumora AI Clarity Workspace
    ├── Note Processor: File upload (TXT, MD) & raw text parsing
    ├── Resilient AI Engine (aiEngine.ts)
    │   ├── Primary Provider: Anthropic Claude / OpenAI API integration
    │   └── Resilience Fallback Engine: Deterministic heuristic extractor (zero key required!)
    ├── Summary View: Priority topic badges (Critical, High Yield, Core Concept)
    ├── Flashcard Studio: 3D perspective flip cards with keyboard navigation (Space/Enter/Arrows)
    ├── Quiz Engine: Interactive MCQs with instant scoring & explanation drawer
    ├── Study Planner: Target exam date & daily study hour calculations
    └── Progress Tracker: LocalStorage analytics & memory retention score
```

---

## 🤖 AI Integration & Resilience Engineering (FE-07)

### Why this is a meaningful AI feature (Not a Chatbot)
Instead of a simple text-in/text-out chatbot prompt, Lumora implements a structured **multi-stage AI study asset pipeline**:
1. **Extraction & Executive Summary**: Identifies core definitions and structures concise summaries.
2. **High-Yield Topic Classification**: Tags topics with priority badges (`critical`, `high-yield`, `core concept`).
3. **Active Recall Flashcards**: Converts definitions into question-and-answer flashcard pairs.
4. **Adaptive MCQ Quiz Generation**: Generates 4-option questions with detailed distractor explanations.
5. **Study Planner Math**: Computes daily study hour distribution across exam target dates.

### Dual-Mode AI Resilience Architecture
To prevent API failure, rate limiting, or key absence from breaking the user experience:
- **Real LLM Mode**: Accepts user-supplied Anthropic Claude API key (`claude-3-5-sonnet`) or OpenAI API key (`gpt-4o-mini`).
- **Smart Fallback Engine**: If no API key is set, or if an API call times out / fails, Lumora seamlessly falls back to a built-in heuristic NLP processor. This guarantees the app is **100% functional out of the box** for any evaluator or student.

---

## 🧪 Testing Evidence (FE-09)

Lumora includes a comprehensive unit test suite built with **Vitest**, **React Testing Library**, and **JSDOM**.

### Test Execution Results
```
 RUN  v4.1.10 C:/Users/Areej/.gemini/antigravity/scratch/lumora

 ✓ src/tests/aiEngine.test.ts (1 test)
 ✓ src/tests/HeroSection.test.tsx (3 tests)
 ✓ src/tests/QuizView.test.tsx (2 tests)
 ✓ src/tests/FlashcardViewer.test.tsx (4 tests)

 Test Files  4 passed (4)
      Tests  10 passed (10)
   Duration  2.00s
```

---

## ♿ Accessibility & Performance Audit (FE-10)

- **Lighthouse Performance Score**: Target 95+ (Mobile & Desktop).
- **WCAG 2.1 AA Compliance**:
  - Full keyboard accessibility: Navigating flashcards (`Space` to flip, `ArrowLeft` / `ArrowRight` to switch cards).
  - Explicit ARIA attributes (`role="button"`, `aria-label`, `aria-expanded`).
  - High-contrast typography exceeding WCAG 4.5:1 ratio.
- **Audit Improvement Made**: Replaced non-interactive `<div>` click handlers with semantic `<button>` elements and `tabIndex={0}` keydown listener support on 3D flashcards.

---

## ⚠️ Known Limitations & Future Enhancements

1. **PDF Binary Parsing**: Currently parses plain text, `.txt`, and `.md` directly in browser. Future updates will incorporate PDF.js for client-side binary PDF text extraction.
2. **Spaced Repetition Scheduling**: Flashcard mastery currently tracks score percentages; future versions will implement the SuperMemo SM-2 spaced repetition algorithm.

---

## 📜 License
MIT License. Built for Capstone Submission — Frontend AI Engineering Track.
