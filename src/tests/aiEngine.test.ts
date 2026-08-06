import { describe, it, expect } from 'vitest';
import { processNotesWithAI } from '../services/aiEngine';

describe('aiEngine Service Resilience & Schema', () => {
  it('generates a complete structured response from raw notes in fallback mode', async () => {
    const title = 'Computer Science Algorithms';
    const text = 'Sorting algorithms rearrange elements of a list in a specific order. QuickSort is a divide-and-conquer algorithm with average time complexity of O(n log n). MergeSort guarantees O(n log n) even in worst case scenarios.';

    const result = await processNotesWithAI(title, text, '2026-08-30', 2, '', 'fallback');

    expect(result.summary.title).toBe(title);
    expect(result.summary.keyPoints.length).toBeGreaterThan(0);
    expect(result.summary.importantTopics.length).toBeGreaterThan(0);

    expect(result.flashcards.length).toBeGreaterThan(0);
    expect(result.flashcards[0]).toHaveProperty('question');
    expect(result.flashcards[0]).toHaveProperty('answer');

    expect(result.quizzes.length).toBeGreaterThan(0);
    expect(result.quizzes[0].options).toHaveLength(4);

    expect(result.studyPlan.schedule.length).toBeGreaterThan(0);
  });
});
