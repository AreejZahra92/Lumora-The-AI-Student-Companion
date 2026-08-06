import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { HeroSection } from '../components/HeroSection';

describe('HeroSection Component', () => {
  it('renders the brand title and main heading correctly', () => {
    render(
      <HeroSection
        activeTab="upload"
        onSelectTab={vi.fn()}
        selectedProvider="fallback"
        onOpenApiKeyModal={vi.fn()}
        workspaceOpen={false}
        onToggleWorkspace={vi.fn()}
      />
    );

    expect(screen.getByTitle('Lumora Home')).toBeInTheDocument();
    expect(screen.getByText(/Clarity in an Endlessly/i)).toBeInTheDocument();
    expect(screen.getByText(/Lumora — The AI Student Companion/i)).toBeInTheDocument();
  });

  it('renders video switcher buttons and updates active video on click', () => {
    render(
      <HeroSection
        activeTab="upload"
        onSelectTab={vi.fn()}
        selectedProvider="fallback"
        onOpenApiKeyModal={vi.fn()}
        workspaceOpen={false}
        onToggleWorkspace={vi.fn()}
      />
    );

    const goldenHourBtn = screen.getByText('Golden Hour');
    const stillWaterBtn = screen.getByText('Still Water');

    expect(goldenHourBtn).toBeInTheDocument();
    expect(stillWaterBtn).toBeInTheDocument();

    fireEvent.click(stillWaterBtn);
    expect(stillWaterBtn).toHaveClass('opacity-100');
  });

  it('renders integrated AI feature tabs in top liquid glass navbar pill', () => {
    render(
      <HeroSection
        activeTab="upload"
        onSelectTab={vi.fn()}
        selectedProvider="fallback"
        onOpenApiKeyModal={vi.fn()}
        workspaceOpen={false}
        onToggleWorkspace={vi.fn()}
      />
    );

    expect(screen.getByText('Note Processor')).toBeInTheDocument();
    expect(screen.getByText('Summary')).toBeInTheDocument();
    expect(screen.getByText('Flashcard Studio')).toBeInTheDocument();
    expect(screen.getByText('MCQ Quiz')).toBeInTheDocument();
  });
});
