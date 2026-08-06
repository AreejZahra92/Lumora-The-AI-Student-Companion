import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { FlashcardViewer } from '../components/FlashcardViewer';
import type { Flashcard } from '../types';

const mockCards: Flashcard[] = [
  {
    id: 'fc1',
    noteId: 'n1',
    chapter: 'Quantum Mechanics',
    question: 'What is Wave-Particle Duality?',
    answer: 'The concept that light and matter exhibit both wave-like and particle-like properties.',
    mastered: false
  },
  {
    id: 'fc2',
    noteId: 'n1',
    chapter: 'Quantum Mechanics',
    question: 'What is the Uncertainty Principle?',
    answer: 'Position and momentum cannot both be measured precisely simultaneously.',
    mastered: true
  }
];

describe('FlashcardViewer Component', () => {
  it('renders flashcard front question by default', () => {
    render(<FlashcardViewer flashcards={mockCards} onToggleMastery={vi.fn()} />);

    expect(screen.getByText('What is Wave-Particle Duality?')).toBeInTheDocument();
    expect(screen.getByText('Flashcard Deck (1 / 2)')).toBeInTheDocument();
  });

  it('flips to back answer on card click', () => {
    render(<FlashcardViewer flashcards={mockCards} onToggleMastery={vi.fn()} />);

    const cardButton = screen.getByRole('button', { name: /Flashcard: Showing Question/i });
    fireEvent.click(cardButton);

    expect(screen.getByText('The concept that light and matter exhibit both wave-like and particle-like properties.')).toBeInTheDocument();
  });

  it('navigates to next card when next button is clicked', () => {
    render(<FlashcardViewer flashcards={mockCards} onToggleMastery={vi.fn()} />);

    const nextBtn = screen.getByLabelText('Next Flashcard');
    fireEvent.click(nextBtn);

    expect(screen.getByText('What is the Uncertainty Principle?')).toBeInTheDocument();
    expect(screen.getByText('Flashcard Deck (2 / 2)')).toBeInTheDocument();
  });

  it('calls onToggleMastery when mark as mastered button is clicked', () => {
    const mockToggle = vi.fn();
    render(<FlashcardViewer flashcards={mockCards} onToggleMastery={mockToggle} />);

    const markBtn = screen.getByText('Mark as Mastered');
    fireEvent.click(markBtn);

    expect(mockToggle).toHaveBeenCalledWith('fc1');
  });
});
