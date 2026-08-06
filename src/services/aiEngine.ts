import type { ChapterSummary, Flashcard, QuizQuestion, StudyPlan } from '../types';

export interface GenerateResult {
  summary: ChapterSummary;
  flashcards: Flashcard[];
  quizzes: QuizQuestion[];
  studyPlan: StudyPlan;
}

export function generateHeuristicAnalysis(
  noteTitle: string,
  rawText: string,
  examDate?: string,
  dailyHours: number = 2
): GenerateResult {
  const noteId = 'note_' + Date.now();
  
  // Extract paragraphs and sentences
  const paragraphs = rawText.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  const sentences = rawText
    .split(/(?<=[.!?])\s+/)
    .filter(s => s.trim().length > 15);

  const keyPoints = sentences.length >= 3
    ? sentences.slice(0, 5)
    : [
        `${noteTitle} forms the core foundation for this chapter topic.`,
        `Key concepts focus on structural definitions, core principles, and testable exam scenarios.`,
        `Active recall and regular testing double long-term memory retention for this subject.`
      ];

  // Generate Summary
  const summary: ChapterSummary = {
    id: 'sum_' + Date.now(),
    noteId,
    title: noteTitle,
    overview: paragraphs[0] || rawText.slice(0, 350) || `Comprehensive analytical breakdown of ${noteTitle}, highlighting key principles, definitions, and high-yield testable topics.`,
    keyPoints,
    importantTopics: [
      {
        name: `${noteTitle} Fundamentals`,
        description: 'Core foundational definitions, primary formulas, and structural rules.',
        priority: 'critical'
      },
      {
        name: 'High-Yield Exam Scenarios',
        description: 'Common trick questions, edge cases, and typical exam problem statements.',
        priority: 'high'
      },
      {
        name: 'Synthesis & Applications',
        description: 'Integrating concepts across chapters for comprehensive essay or problem questions.',
        priority: 'medium'
      }
    ]
  };

  // Generate 10 Flashcards
  const flashcards: Flashcard[] = [];
  const cardTopics = sentences.length >= 6 ? sentences.slice(0, 10) : [
    `What is the central concept of ${noteTitle}?`,
    `What are the main components of this topic?`,
    `How is this concept tested on examinations?`,
    `What is the primary rule or theorem derived here?`,
    `How does this topic apply to practical scenarios?`,
    `What common pitfalls occur when solving problems on ${noteTitle}?`,
    `Why is active recall essential when studying this subject?`,
    `What is the relationship between theory and application here?`,
    `What edge cases should be remembered for exam day?`,
    `How do you synthesize this topic with broader concepts?`
  ];

  cardTopics.forEach((topic, idx) => {
    flashcards.push({
      id: `fc_${Date.now()}_${idx}`,
      noteId,
      chapter: noteTitle,
      question: topic.endsWith('?') ? topic : `Explain the significance of: "${topic.slice(0, 65)}..."`,
      answer: sentences[idx + 1] || `Key understanding: This component forms the backbone of ${noteTitle} and is critical for both theoretical and practical problem solving.`,
      mastered: false
    });
  });

  // Generate 10 MCQ Questions
  const quizzes: QuizQuestion[] = [
    {
      id: `q_${Date.now()}_1`,
      question: `1. Which statement best summarizes the primary takeaway of "${noteTitle}"?`,
      options: [
        keyPoints[0] || `The core principles govern fundamental behavior under standard conditions.`,
        `It is completely unrelated to real-world applications or exam testing.`,
        `It only applies in hypothetical extreme edge cases.`,
        `None of the above statements are valid.`
      ],
      correctIndex: 0,
      explanation: `Option 1 captures the core principle derived directly from your notes: "${keyPoints[0] || noteTitle}".`
    },
    {
      id: `q_${Date.now()}_2`,
      question: `2. When preparing for exam questions on ${noteTitle}, what should you prioritize first?`,
      options: [
        `Skipping foundational definitions and memorizing complex proofs only.`,
        `Mastering the High-Yield Exam Scenarios and core definitions first.`,
        `Ignoring past papers and focusing exclusively on formatting.`,
        `Assuming all topics carry equal weight without prioritization.`
      ],
      correctIndex: 1,
      explanation: `Prioritizing high-yield exam scenarios ensures maximum return on your study hours.`
    },
    {
      id: `q_${Date.now()}_3`,
      question: `3. How should flashcards be utilized for maximum long-term retention?`,
      options: [
        `Cramming 500 cards in a single sitting right before the exam.`,
        `Active recall combined with self-rated spaced repetition.`,
        `Reading the answers directly without attempting recall first.`,
        `Only reviewing flashcards after taking the final exam.`
      ],
      correctIndex: 1,
      explanation: `Active recall (attempting memory retrieval before flipping) is scientifically proven to double retention.`
    },
    {
      id: `q_${Date.now()}_4`,
      question: `4. Which of the following best describes the structural role of ${noteTitle}?`,
      options: [
        `It provides a foundational framework for analyzing related principles.`,
        `It operates entirely in isolation without interacting with other concepts.`,
        `It is a legacy theory that has been completely disproven.`,
        `It is impossible to test on standardized multiple-choice examinations.`
      ],
      correctIndex: 0,
      explanation: `Foundational frameworks form the backbone for analytical problem solving in this field.`
    },
    {
      id: `q_${Date.now()}_5`,
      question: `5. In the context of ${noteTitle}, what is a common pitfall students encounter on exams?`,
      options: [
        `Confusing core terms or misapplying foundational formulas in multi-step problems.`,
        `Reading questions carefully before selecting an option.`,
        `Using systematic elimination on distractor choices.`,
        `Reviewing executive chapter summaries beforehand.`
      ],
      correctIndex: 0,
      explanation: `Misapplying foundational formulas under timed pressure is the most common cause of distractor selection.`
    },
    {
      id: `q_${Date.now()}_6`,
      question: `6. What is the key advantage of breaking lecture notes into discrete study modules?`,
      options: [
        `It increases cognitive load and causes fatigue.`,
        `It allows targeted focus on high-priority weak areas and active testing.`,
        `It guarantees 100% score without requiring practice.`,
        `It prevents you from organizing a daily study schedule.`
      ],
      correctIndex: 1,
      explanation: `Targeted modular testing reduces cognitive fatigue and pinpoints exact knowledge gaps.`
    },
    {
      id: `q_${Date.now()}_7`,
      question: `7. Which factor is most crucial when evaluating problem statements regarding ${noteTitle}?`,
      options: [
        `Identifying given parameters and verifying underlying assumptions.`,
        `Selecting the longest available option without reading the prompt.`,
        `Assuming initial conditions are always zero.`,
        `Ignoring boundary conditions specified in the problem.`
      ],
      correctIndex: 0,
      explanation: `Checking given parameters and boundary conditions prevents trap options in numerical or conceptual MCQs.`
    },
    {
      id: `q_${Date.now()}_8`,
      question: `8. How does spacing out study sessions over multiple days affect memory consolidation?`,
      options: [
        `It weakens neural connections and leads to memory decay.`,
        `It reinforces long-term memory trace through sleep-dependent consolidation.`,
        `It has no measurable impact on test performance.`,
        `It reduces exam confidence compared to single-night cramming.`
      ],
      correctIndex: 1,
      explanation: `Distributed practice allows memory consolidation between sessions, leading to higher exam scores.`
    },
    {
      id: `q_${Date.now()}_9`,
      question: `9. What distinguishes a 'Critical Exam Topic' badge from a standard review item?`,
      options: [
        `Critical topics carry heavy weight on exams and require thorough mastery.`,
        `Critical topics can be safely skipped during final revision.`,
        `Critical topics contain no formulas or testable points.`,
        `Critical topics are only relevant for postgraduate research.`
      ],
      correctIndex: 0,
      explanation: `Critical Exam Topics are primary assessment targets that account for significant exam point allocation.`
    },
    {
      id: `q_${Date.now()}_10`,
      question: `10. What is the optimal final step before entering the exam room for ${noteTitle}?`,
      options: [
        `A rapid comprehensive mock review of key points and active recall weak spots.`,
        `Learning completely new complex topics 5 minutes before the exam starts.`,
        `Discarding all study notes and formula sheets.`,
        `Ignoring exam time constraints and pacing strategies.`
      ],
      correctIndex: 0,
      explanation: `A targeted mock review reinforces high-confidence recall of key formulas and definitions right before testing.`
    }
  ];

  // Generate Study Plan
  const daysCount = 5;
  const targetDate = examDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
  
  const schedule = Array.from({ length: daysCount }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    const focusAreas = [
      `Initial Deep Read & Summary Review of ${noteTitle}`,
      `Flashcard Active Recall & Concept Drilling`,
      `Quiz Self-Testing & Weakness Analysis (10 MCQs)`,
      `High-Yield Problem Solving & Formula Practice`,
      `Final Comprehensive Mock Review`
    ];

    return {
      day: i + 1,
      dateStr,
      focusArea: focusAreas[i % focusAreas.length],
      tasks: [
        `Review chapter summary (${Math.round(dailyHours * 30)} min)`,
        `Complete ${5 + i * 2} active flashcard reps`,
        `Solve 10 chapter quiz MCQs and review explanations`
      ],
      estimatedMinutes: dailyHours * 60,
      completed: false
    };
  });

  const studyPlan: StudyPlan = {
    id: `plan_${Date.now()}`,
    noteTitle,
    examDate: targetDate,
    dailyHours,
    totalDays: daysCount,
    schedule
  };

  return { summary, flashcards, quizzes, studyPlan };
}

export async function processNotesWithAI(
  noteTitle: string,
  rawText: string,
  examDate?: string,
  dailyHours: number = 2,
  provider: string = 'fallback',
  apiKey: string = ''
): Promise<GenerateResult> {
  if (provider === 'anthropic' && apiKey.trim()) {
    try {
      return await callAnthropicAPI(noteTitle, rawText, examDate, dailyHours, apiKey);
    } catch (err) {
      console.warn('Anthropic API failed, falling back to built-in engine:', err);
    }
  }

  if (provider === 'openai' && apiKey.trim()) {
    try {
      return await callOpenAIAPI(noteTitle, rawText, examDate, dailyHours, apiKey);
    } catch (err) {
      console.warn('OpenAI API failed, falling back to built-in engine:', err);
    }
  }

  return generateHeuristicAnalysis(noteTitle, rawText, examDate, dailyHours);
}

async function callAnthropicAPI(
  noteTitle: string,
  rawText: string,
  examDate?: string,
  dailyHours: number = 2,
  apiKey: string = ''
): Promise<GenerateResult> {
  const prompt = `Analyze the following lecture notes titled "${noteTitle}". Respond strictly in JSON format matching this structure:
{
  "summary": { "overview": "...", "keyPoints": ["..."], "importantTopics": [{"name": "...", "description": "...", "priority": "critical"|"high"|"medium"}] },
  "flashcards": [{"question": "...", "answer": "..."}],
  "quizzes": [10 multiple choice questions: {"question": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "..."}]
}
Notes content: ${rawText.slice(0, 3000)}`;

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'dangerously-allow-browser': 'true'
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 3000,
      messages: [{ role: 'user', content: prompt }]
    })
  });

  if (!res.ok) {
    throw new Error(`Anthropic API request failed with status ${res.status}`);
  }

  const data = await res.json();
  const textResponse = data.content?.[0]?.text || '';
  const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    const parsed = JSON.parse(jsonMatch[0]);
    return formatParsedLLMData(parsed, noteTitle, rawText, examDate, dailyHours);
  }
  throw new Error('Could not parse structured JSON from Anthropic response.');
}

async function callOpenAIAPI(
  noteTitle: string,
  rawText: string,
  examDate?: string,
  dailyHours: number = 2,
  apiKey: string = ''
): Promise<GenerateResult> {
  const prompt = `Analyze these lecture notes: "${noteTitle}". Respond in strictly valid JSON:
{
  "summary": { "overview": "string", "keyPoints": ["string"], "importantTopics": [{"name": "string", "description": "string", "priority": "high"}] },
  "flashcards": [{"question": "string", "answer": "string"}],
  "quizzes": [10 multiple choice questions: {"question": "string", "options": ["string","string","string","string"], "correctIndex": 0, "explanation": "string"}]
}
Content: ${rawText.slice(0, 3000)}`;

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [{ role: 'user', content: prompt }]
    })
  });

  if (!res.ok) {
    throw new Error(`OpenAI API failed with status ${res.status}`);
  }

  const data = await res.json();
  const content = data.choices?.[0]?.message?.content || '{}';
  const parsed = JSON.parse(content);
  return formatParsedLLMData(parsed, noteTitle, rawText, examDate, dailyHours);
}

function formatParsedLLMData(
  parsed: any,
  noteTitle: string,
  rawText: string,
  examDate?: string,
  dailyHours: number = 2
): GenerateResult {
  const noteId = 'note_' + Date.now();
  const fallback = generateHeuristicAnalysis(noteTitle, rawText, examDate, dailyHours);

  const summary: ChapterSummary = {
    id: 'sum_' + Date.now(),
    noteId,
    title: noteTitle,
    overview: parsed.summary?.overview || fallback.summary.overview,
    keyPoints: Array.isArray(parsed.summary?.keyPoints) ? parsed.summary.keyPoints : fallback.summary.keyPoints,
    importantTopics: Array.isArray(parsed.summary?.importantTopics) ? parsed.summary.importantTopics : fallback.summary.importantTopics
  };

  const flashcards: Flashcard[] = (parsed.flashcards || []).map((f: any, idx: number) => ({
    id: `fc_${Date.now()}_${idx}`,
    noteId,
    chapter: noteTitle,
    question: f.question || 'Key Question',
    answer: f.answer || 'Answer details.',
    mastered: false
  }));

  const quizzes: QuizQuestion[] = (parsed.quizzes || []).map((q: any, idx: number) => ({
    id: `q_${Date.now()}_${idx}`,
    question: q.question || 'Exam Question',
    options: Array.isArray(q.options) && q.options.length === 4 ? q.options : ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
    explanation: q.explanation || 'Detailed explanation of the correct choice.'
  }));

  return {
    summary,
    flashcards: flashcards.length > 0 ? flashcards : fallback.flashcards,
    quizzes: quizzes.length > 0 ? quizzes : fallback.quizzes,
    studyPlan: fallback.studyPlan
  };
}
