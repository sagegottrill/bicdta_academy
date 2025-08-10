import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AppProvider, useAppContext } from '../AppContext';

// Test component to access context
const TestComponent = () => {
  const {
    language,
    setLanguage,
    isTeacherMode,
    setIsTeacherMode,
    offlineMode,
    toggleOfflineMode,
    progressData,
    updateProgress,
    assessmentProgress,
    updateAssessmentProgress,
    gameProgress,
    updateGameProgress,
  } = useAppContext();

  return (
    <div>
      <div data-testid="language">{language}</div>
      <div data-testid="teacher-mode">{isTeacherMode.toString()}</div>
      <div data-testid="offline-mode">{offlineMode.toString()}</div>
      <div data-testid="progress-data">{JSON.stringify(progressData)}</div>
      <div data-testid="assessment-progress">{JSON.stringify(assessmentProgress)}</div>
      <div data-testid="game-progress">{JSON.stringify(gameProgress)}</div>
      
      <button onClick={() => setLanguage('ha')} data-testid="set-hausa">
        Set Hausa
      </button>
      <button onClick={() => setIsTeacherMode(true)} data-testid="set-teacher-mode">
        Set Teacher Mode
      </button>
      <button onClick={() => toggleOfflineMode()} data-testid="set-offline-mode">
        Set Offline Mode
      </button>
      <button 
        onClick={() => updateProgress('english', true, 30)}
        data-testid="update-progress"
      >
        Update Progress
      </button>
      <button 
        onClick={() => updateAssessmentProgress('english', 85, 20, 17, 300)}
        data-testid="update-assessment"
      >
        Update Assessment
      </button>
      <button 
        onClick={() => updateGameProgress('typing-game', 100, 5, ['speed-demon'])}
        data-testid="update-game"
      >
        Update Game
      </button>
    </div>
  );
};

describe('AppContext', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  it('should provide default context values', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    expect(screen.getByTestId('language')).toHaveTextContent('en');
    expect(screen.getByTestId('teacher-mode')).toHaveTextContent('false');
    expect(screen.getByTestId('offline-mode')).toHaveTextContent('false');
    expect(screen.getByTestId('progress-data')).toHaveTextContent('{}');
    expect(screen.getByTestId('assessment-progress')).toHaveTextContent('{}');
    expect(screen.getByTestId('game-progress')).toHaveTextContent('{}');
  });

  it('should change language when setLanguage is called', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    fireEvent.click(screen.getByTestId('set-hausa'));
    
    expect(screen.getByTestId('language')).toHaveTextContent('ha');
  });

  it('should toggle teacher mode when setIsTeacherMode is called', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    fireEvent.click(screen.getByTestId('set-teacher-mode'));
    
    expect(screen.getByTestId('teacher-mode')).toHaveTextContent('true');
  });

  it('should toggle offline mode when toggleOfflineMode is called', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    fireEvent.click(screen.getByTestId('set-offline-mode'));
    
    expect(screen.getByTestId('offline-mode')).toHaveTextContent('true');
  });

  it('should update progress when updateProgress is called', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    fireEvent.click(screen.getByTestId('update-progress'));
    
    const progressText = screen.getByTestId('progress-data').textContent;
    const progress = JSON.parse(progressText || '{}');
    
    expect(progress.english).toBeDefined();
    expect(progress.english.completedModules).toBeGreaterThan(0);
  });

  it('should update assessment progress when updateAssessmentProgress is called', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    fireEvent.click(screen.getByTestId('update-assessment'));
    
    const progressText = screen.getByTestId('assessment-progress').textContent;
    const progress = JSON.parse(progressText || '{}');
    
    expect(progress.english).toBeDefined();
    expect(progress.english.score).toBe(85);
  });

  it('should update game progress when updateGameProgress is called', () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    fireEvent.click(screen.getByTestId('update-game'));
    
    const progressText = screen.getByTestId('game-progress').textContent;
    const progress = JSON.parse(progressText || '{}');
    
    expect(progress['typing-game']).toBeDefined();
    expect(progress['typing-game'].highScore).toBe(100);
  });

  it('should persist data to localStorage', async () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>
    );

    fireEvent.click(screen.getByTestId('set-hausa'));
    fireEvent.click(screen.getByTestId('update-progress'));

    await waitFor(() => {
      expect(localStorage.setItem).toHaveBeenCalled();
    });
  });
});
