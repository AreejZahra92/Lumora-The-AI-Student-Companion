import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { QuizView } from '../components/QuizView';
import type { QuizQuestion } from '../types';

const mockQuizzes: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the primary function of TCP?',
    options: [
      'Reliable, ordered byte stream delivery',
      'Unreliable connectionless streaming',
      'Encrypted key exchange only',
      'Domain name translation'
    ],
    correctIndex: 0,
    explanation: 'TCP guarantees reliable and ordered stream delivery over IP networks.'
  }
];

describe('QuizView Component', () => {
  it('renders question and option choices', () => {
    render(<QuizView quizzes={mockQuizzes} />);

    expect(screen.getByText('What is the primary function of TCP?')).toBeInTheDocument();
    expect(screen.getByText('Reliable, ordered byte stream delivery')).toBeInTheDocument();
  });

  it('reveals explanation and updates score upon selecting an option', () => {
    render(<QuizView quizzes={mockQuizzes} />);

    const correctOption = screen.getByText('Reliable, ordered byte stream delivery');
    fireEvent.click(correctOption);

    expect(screen.getByText(/Explanation & Insight/i)).toBeInTheDocument();
    expect(screen.getByText('TCP guarantees reliable and ordered stream delivery over IP networks.')).toBeInTheDocument();
    expect(screen.getByText('1 / 1')).toBeInTheDocument();
  });
});
