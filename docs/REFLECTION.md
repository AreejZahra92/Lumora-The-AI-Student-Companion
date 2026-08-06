# 🎓 Capstone Reflection: Building Lumora

**Student**: Capstone Intern  
**Project**: Lumora — Production AI-Enhanced Study Companion & Focus App  
**Track**: Frontend AI Engineering (Week 8)

---

## 1. What was hardest? Why?

The most challenging technical aspect of building **Lumora** was balancing the aesthetic elegance of a cinematic video-heavy hero section with strict WCAG 2.1 AA accessibility standards and bulletproof AI resilience.

Specifically:
- **Video & Animation Performance**: Stacking 4 full-viewport looping videos and driving a continuous `translateY` train-bob animation over a liquid glass backdrop risks high GPU/CPU consumption or layout shifts on lower-end mobile devices. Achieving smooth 60fps transitions required precise CSS GPU layering (`will-change: opacity, transform`) and opacity crossfades.
- **Accessible 3D Flashcards**: Designing a 3D perspective flip card that feels tactile while remaining 100% accessible to screen readers and keyboard users required careful ARIA attribute state management and keydown listeners (`Space`, `Enter`, `Arrow` keys).

---

## 2. What would you do differently next time?

If rebuilding Lumora from scratch:
- **Server-Side AI API Proxy**: Instead of invoking LLM APIs client-side or relying on local keys, I would deploy a lightweight Next.js or Cloudflare Worker edge API route to handle rate-limiting, request caching, and prompt token optimization server-side.
- **Incremental PDF Parsing**: I would integrate `pdfjs-dist` worker threads directly for client-side multi-page PDF rendering rather than relying on plain-text copy-paste.

---

## 3. One thing learned that surprised you

I was surprised by how much **error handling and prompt design impact user trust**. 

When AI applications fail silently or output unstructured text, users assume the entire product is broken. By designing a **dual-mode resilience engine** (where an intelligent heuristic processor immediately takes over if an API key is missing or network times out), the app **never leaves the user stuck on a loading screen or broken card**. Providing instant visual feedback, clear toast alerts, and deterministic fallback data transformed the user experience from an fragile prototype into a dependable production tool.

---

## 4. Summary of Capstone Success
- **Shipped Product**: Complete, functional, production-ready AI Study Companion app.
- **Visual Design**: Full implementation of the Lumora cinematic hero aesthetic (Instrument Serif font, 4 video background crossfade switcher, liquid glass system, train-bob continuous animation, dark mode shift for Deep Woods).
- **Tests**: 100% passing Vitest test suite across AI engine services and UI components.
- **Readiness**: Production checklist completed and signed off.
