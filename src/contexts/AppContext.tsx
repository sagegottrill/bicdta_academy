import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { toast } from '@/components/ui/use-toast';


interface Feedback {
  id: string;
  type: 'student' | 'facilitator';
  content: string;
  rating: number;
  date: string;
}

interface ProgressData {
  subjectId: string;
  completedModules: number;
  totalModules: number;
  lastAccessed: string;
  timeSpent: number; // in minutes
}

interface AssessmentProgress {
  subjectId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeTaken: number; // in seconds
  date: string;
  attempts: number;
  bestScore: number;
}

interface GameProgress {
  gameId: string;
  highScore: number;
  totalGames: number;
  totalScore: number;
  averageScore: number;
  lastPlayed: string;
  timeSpent: number; // in minutes
  achievements: string[];
}

interface AppContextType {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  language: 'en' | 'ha' | 'kr';
  setLanguage: (lang: 'en' | 'ha' | 'kr') => void;
  offlineMode: boolean;
  toggleOfflineMode: () => void;
  isTeacherMode: boolean;
  setIsTeacherMode: (mode: boolean) => void;
  feedback: Feedback[];
  submitFeedback: (feedback: Omit<Feedback, 'id' | 'date'>) => void;
  completedModules: string[];
  completeModule: (moduleId: string) => void;
  progressData: Record<string, ProgressData>;
  updateProgress: (subjectId: string, lessonCompleted?: boolean, timeSpent?: number, totalModules?: number) => void;
  getProgress: (subjectId: string) => ProgressData;
  // Assessment Progress
  assessmentProgress: Record<string, AssessmentProgress>;
  updateAssessmentProgress: (subjectId: string, score: number, totalQuestions: number, correctAnswers: number, timeTaken: number) => void;
  getAssessmentProgress: (subjectId: string) => AssessmentProgress;
  // Game Progress
  gameProgress: Record<string, GameProgress>;
  updateGameProgress: (gameId: string, score: number, timeSpent: number, achievements?: string[]) => void;
  getGameProgress: (gameId: string) => GameProgress;
  // Save/Load from localStorage
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
  resetProgress: () => void;
}

const defaultAppContext: AppContextType = {
  sidebarOpen: false,
  toggleSidebar: () => {},
  language: 'en',
  setLanguage: () => {},
  offlineMode: false,
  toggleOfflineMode: () => {},
  isTeacherMode: false,
  setIsTeacherMode: () => {},
  feedback: [],
  submitFeedback: () => {},
  completedModules: [],
  completeModule: () => {},
  progressData: {},
  updateProgress: () => {},
  getProgress: () => ({ subjectId: '', completedModules: 0, totalModules: 0, lastAccessed: '', timeSpent: 0 }),
  assessmentProgress: {},
  updateAssessmentProgress: () => {},
  getAssessmentProgress: () => ({ subjectId: '', score: 0, totalQuestions: 0, correctAnswers: 0, timeTaken: 0, date: '', attempts: 0, bestScore: 0 }),
  gameProgress: {},
  updateGameProgress: () => {},
  getGameProgress: () => ({ gameId: '', highScore: 0, totalGames: 0, totalScore: 0, averageScore: 0, lastPlayed: '', timeSpent: 0, achievements: [] }),
  saveToLocalStorage: () => {},
  loadFromLocalStorage: () => {},
  resetProgress: () => {},
};

const AppContext = createContext<AppContextType>(defaultAppContext);

export const useAppContext = () => useContext(AppContext);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [language, setLanguage] = useState<'en' | 'ha' | 'kr'>('en');
  const [offlineMode, setOfflineMode] = useState(false);
  const [isTeacherMode, setIsTeacherMode] = useState(false);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [progressData, setProgressData] = useState<Record<string, ProgressData>>({});
  const [assessmentProgress, setAssessmentProgress] = useState<Record<string, AssessmentProgress>>({});
  const [gameProgress, setGameProgress] = useState<Record<string, GameProgress>>({});

  const toggleSidebar = () => setSidebarOpen(prev => !prev);
  const toggleOfflineMode = () => setOfflineMode(prev => !prev);
  
  const submitFeedback = (newFeedback: Omit<Feedback, 'id' | 'date'>) => {
    const feedback: Feedback = {
      ...newFeedback,
      id: uuidv4(),
      date: new Date().toISOString()
    };
    setFeedback(prev => [...prev, feedback]);
    toast({ title: 'Feedback submitted successfully!' });
  };

  const completeModule = (moduleId: string) => {
    setCompletedModules(prev => [...prev, moduleId]);
  };

  const updateProgress = (subjectId: string, moduleCompleted?: boolean, timeSpent?: number, totalModules?: number) => {
    setProgressData(prev => {
      const current = prev[subjectId] || {
        subjectId,
        completedModules: 0,
        totalModules: totalModules || 0,
        lastAccessed: '',
        timeSpent: 0
      };

      return {
        ...prev,
        [subjectId]: {
          ...current,
          completedModules: moduleCompleted ? current.completedModules + 1 : current.completedModules,
          totalModules: totalModules || current.totalModules,
          lastAccessed: new Date().toISOString(),
          timeSpent: current.timeSpent + (timeSpent || 0)
        }
      };
    });
  };

  const getProgress = (subjectId: string): ProgressData => {
    return progressData[subjectId] || {
      subjectId,
      completedModules: 0,
      totalModules: 0,
      lastAccessed: '',
      timeSpent: 0
    };
  };

  // Assessment Progress Functions
  const updateAssessmentProgress = (subjectId: string, score: number, totalQuestions: number, correctAnswers: number, timeTaken: number) => {
    setAssessmentProgress(prev => {
      const current = prev[subjectId] || {
        subjectId,
        score: 0,
        totalQuestions: 0,
        correctAnswers: 0,
        timeTaken: 0,
        date: '',
        attempts: 0,
        bestScore: 0
      };

      const newAttempts = current.attempts + 1;
      const newBestScore = Math.max(current.bestScore, score);

      return {
        ...prev,
        [subjectId]: {
          subjectId,
          score,
          totalQuestions,
          correctAnswers,
          timeTaken,
          date: new Date().toISOString(),
          attempts: newAttempts,
          bestScore: newBestScore
        }
      };
    });
  };

  const getAssessmentProgress = (subjectId: string): AssessmentProgress => {
    return assessmentProgress[subjectId] || {
      subjectId,
      score: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      timeTaken: 0,
      date: '',
      attempts: 0,
      bestScore: 0
    };
  };

  // Game Progress Functions
  const updateGameProgress = (gameId: string, score: number, timeSpent: number, achievements?: string[]) => {
    setGameProgress(prev => {
      const current = prev[gameId] || {
        gameId,
        highScore: 0,
        totalGames: 0,
        totalScore: 0,
        averageScore: 0,
        lastPlayed: '',
        timeSpent: 0,
        achievements: []
      };

      const newTotalGames = current.totalGames + 1;
      const newTotalScore = current.totalScore + score;
      const newAverageScore = Math.round(newTotalScore / newTotalGames);
      const newHighScore = Math.max(current.highScore, score);
      const newTimeSpent = current.timeSpent + timeSpent;
      const newAchievements = achievements ? [...new Set([...current.achievements, ...achievements])] : current.achievements;

      return {
        ...prev,
        [gameId]: {
          gameId,
          highScore: newHighScore,
          totalGames: newTotalGames,
          totalScore: newTotalScore,
          averageScore: newAverageScore,
          lastPlayed: new Date().toISOString(),
          timeSpent: newTimeSpent,
          achievements: newAchievements
        }
      };
    });
  };

  const getGameProgress = (gameId: string): GameProgress => {
    return gameProgress[gameId] || {
      gameId,
      highScore: 0,
      totalGames: 0,
      totalScore: 0,
      averageScore: 0,
      lastPlayed: '',
      timeSpent: 0,
      achievements: []
    };
  };

  // Local Storage Functions
  const saveToLocalStorage = () => {
    try {
      const data = {
        language,
        offlineMode,
        isTeacherMode,
        feedback,
        completedModules,
        progressData,
        assessmentProgress,
        gameProgress
      };
      localStorage.setItem('bornoLMSData', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  const loadFromLocalStorage = () => {
    try {
      const savedData = localStorage.getItem('bornoLMSData');
      if (savedData) {
        const data = JSON.parse(savedData);
        setLanguage(data.language || 'en');
        setOfflineMode(data.offlineMode || false);
        setIsTeacherMode(data.isTeacherMode || false);
        setFeedback(data.feedback || []);
        setCompletedModules(data.completedModules || []);
        setProgressData(data.progressData || {});
        setAssessmentProgress(data.assessmentProgress || {});
        setGameProgress(data.gameProgress || {});
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  };

  const resetProgress = () => {
    setProgressData({});
    setAssessmentProgress({});
    setGameProgress({});
    setCompletedModules([]);
    localStorage.removeItem('bornoLMSData');
  };

  // Load data on mount
  useEffect(() => {
    loadFromLocalStorage();
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    saveToLocalStorage();
  }, [language, offlineMode, isTeacherMode, feedback, completedModules, progressData, assessmentProgress, gameProgress]);

  return (
    <AppContext.Provider
      value={{
        sidebarOpen,
        toggleSidebar,
        language,
        setLanguage,
        offlineMode,
        toggleOfflineMode,
        isTeacherMode,
        setIsTeacherMode,
        feedback,
        submitFeedback,
        completedModules,
        completeModule,
        progressData,
        updateProgress,
        getProgress,
        assessmentProgress,
        updateAssessmentProgress,
        getAssessmentProgress,
        gameProgress,
        updateGameProgress,
        getGameProgress,
        saveToLocalStorage,
        loadFromLocalStorage,
        resetProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};