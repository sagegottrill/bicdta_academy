import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useAppContext } from '@/contexts/AppContext';
import { CheckCircle, XCircle, Clock, Award, BookOpen, Calculator, Microscope, Heart, Globe, Wrench } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCourses } from '@/data/courses';

interface Question {
  id: string;
  type: 'multiple-choice' | 'fill-blank' | 'true-false';
  question: string;
  options?: string[];
  correctAnswer: string;
  culturalContext?: string;
}

const AssessmentSystem: React.FC = () => {
  const { language, updateAssessmentProgress, getAssessmentProgress } = useAppContext();
  const [activeTest, setActiveTest] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeTaken, setTimeTaken] = useState(0);
  const navigate = useNavigate();

  const translations = {
    en: {
      assessment: 'Assessment Center',
      question: 'Question',
      of: 'of',
      next: 'Next',
      previous: 'Previous',
      submit: 'Submit Assessment',
      results: 'Results',
      score: 'Your Score',
      correct: 'Correct',
      incorrect: 'Incorrect',
      tryAgain: 'Try Again',
      fillBlank: 'Fill in the blank',
      truefalse: 'True or False',
      english: 'English',
      math: 'Mathematics',
      science: 'Basic Science',
      social: 'Social Studies',
      vocational: 'Vocational Skills',
      digital: 'Digital Literacy',
      selectTest: 'Select an Assessment',
      startTest: 'Start Test',
      timeRemaining: 'Time Remaining',
      progress: 'Progress',
      completed: 'Completed',
      pending: 'Pending'
    },
    ha: {
      assessment: 'Cibiyar Gwaji',
      question: 'Tambaya',
      of: 'na',
      next: 'Na gaba',
      previous: 'Na baya',
      submit: 'Tura Gwaji',
      results: 'Sakamako',
      score: 'Makin ka',
      correct: 'Daidai',
      incorrect: 'Ba daidai ba',
      tryAgain: 'Sake gwadawa',
      fillBlank: 'Cika gurbin',
      truefalse: 'Gaskiya ko Karya',
      english: 'Turanci',
      math: 'Lissafi',
      science: 'Kimiyya',
      social: 'Ilimin Al\'umma',
      vocational: 'Fannin Sana\'a',
      digital: 'Ilimin Digital',
      selectTest: 'Zaɓi Gwaji',
      startTest: 'Fara Gwaji',
      timeRemaining: 'Lokacin da ya rage',
      progress: 'Ci gaba',
      completed: 'An kammala',
      pending: 'Ana jira'
    },
    kr: {
      assessment: 'Cibiyar Gwaji',
      question: 'Tambaya',
      of: 'na',
      next: 'Gaba',
      previous: 'Baya',
      submit: 'Aika Gwaji',
      results: 'Sakamako',
      score: 'Makin ku',
      correct: 'Daidai',
      incorrect: 'Ba daidai ba',
      tryAgain: 'Sake kokari',
      fillBlank: 'Cika gurbin',
      truefalse: 'Gaskiya ko Karya',
      english: 'Turanci',
      math: 'Lissafi',
      science: 'Kimiyya',
      social: 'Ilimin Al\'umma',
      vocational: 'Fannin Sana\'a',
      digital: 'Ilimin Digital',
      selectTest: 'Zaɓi Gwaji',
      startTest: 'Fara Gwaji',
      timeRemaining: 'Lokacin da ya rage',
      progress: 'Ci gaba',
      completed: 'An kammala',
      pending: 'Ana jira'
    }
  };

  const t = translations[language];
  const courses = getCourses(t);

  const questions: Question[] = [
    {
      id: '1',
      type: 'multiple-choice',
      question: 'What is the capital city of Borno State?',
      options: ['Maiduguri', 'Kano', 'Lagos', 'Abuja'],
      correctAnswer: 'Maiduguri',
      culturalContext: 'Maiduguri is the historic center of the Kanuri kingdom'
    },
    {
      id: '2',
      type: 'fill-blank',
      question: 'The traditional greeting in Kanuri is ______.',
      correctAnswer: 'Kachalla',
      culturalContext: 'Kachalla is a respectful greeting in Kanuri culture'
    },
    {
      id: '3',
      type: 'true-false',
      question: 'Lake Chad is located near Borno State.',
      correctAnswer: 'true',
      culturalContext: 'Lake Chad is an important water source for the region'
    },
    {
      id: '4',
      type: 'multiple-choice',
      question: 'Which crop is commonly grown in Borno State?',
      options: ['Millet', 'Cocoa', 'Palm Oil', 'Cassava'],
      correctAnswer: 'Millet',
      culturalContext: 'Millet is well-adapted to the Sahel climate'
    }
  ];

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const startAssessment = (testId: string) => {
    setActiveTest(testId);
    setStartTime(Date.now());
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setScore(0);
    setTimeTaken(0);
  };

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    
    const finalScore = correctCount;
    const finalTimeTaken = startTime ? Math.round((Date.now() - startTime) / 1000) : 0;
    
    setScore(finalScore);
    setTimeTaken(finalTimeTaken);
    setShowResults(true);
    
    // Save assessment progress
    if (activeTest) {
      updateAssessmentProgress(
        activeTest,
        finalScore,
        questions.length,
        correctCount,
        finalTimeTaken
      );
    }
  };

  const resetAssessment = () => {
    setActiveTest(null);
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setScore(0);
    setStartTime(null);
    setTimeTaken(0);
  };

  if (!activeTest) {
    return (
      <div className="space-y-8 px-8 py-6">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 p-8 text-white shadow-2xl">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
                  📝 {t.assessment}
                </h1>
                <p className="text-xl text-white/90 font-medium">
                  Test your knowledge and track your progress
                </p>
              </div>
              <div className="hidden md:block">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                  <span className="text-3xl">🎯</span>
                </div>
              </div>
            </div>
            
            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
                <div className="text-2xl font-bold">
                  {courses.reduce((total, course) => total + getAssessmentProgress(course.id).attempts, 0)}
                </div>
                <div className="text-sm text-white/80 font-medium">Total Attempts</div>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
                <div className="text-2xl font-bold">
                  {(() => {
                    const allProgress = courses.map(course => getAssessmentProgress(course.id));
                    const totalScore = allProgress.reduce((sum, p) => sum + p.bestScore, 0);
                    const totalPossible = allProgress.reduce((sum, p) => sum + p.totalQuestions, 0);
                    return totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : 0;
                  })()}%
                </div>
                <div className="text-sm text-white/80 font-medium">Best Average</div>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
                <div className="text-2xl font-bold">
                  {courses.filter(course => getAssessmentProgress(course.id).attempts > 0).length}
                </div>
                <div className="text-sm text-white/80 font-medium">Subjects Tested</div>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
                <div className="text-2xl font-bold">⭐</div>
                <div className="text-sm text-white/80 font-medium">Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Assessment Selection */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-plant-dark mb-2">{t.selectTest}</h2>
              <p className="text-plant-deep text-lg">Choose a subject to begin your assessment</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const emoji = {
                english: '📖',
                math: '🔢',
                science: '🔬',
                values: '💡',
                social: '🌍',
                vocational: '🛠️',
                digital: '💻'
              }[course.id];

              const progress = getAssessmentProgress(course.id);
              const progressPercentage = progress.totalQuestions > 0 ? Math.round((progress.correctAnswers / progress.totalQuestions) * 100) : 0;

                return (
                <div 
                  key={course.id} 
                  className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-plant-pale/50 transform hover:-translate-y-2 cursor-pointer"
                  onClick={() => {
                    // Navigate to the specific assessment page with 50 questions
                    const assessmentRoutes = {
                      english: '/english-assessment',
                      math: '/math-assessment',
                      science: '/science-assessment',
                      social: '/social-assessment',
                      vocational: '/vocational-assessment',
                      digital: '/digital-literacy-assessment'
                    };
                    const route = assessmentRoutes[course.id];
                    if (route) {
                      navigate(route);
                    } else {
                      startAssessment(course.id); // Fallback to old system
                    }
                  }}
                >
                  {/* Progress Bar */}
                  <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-green-500 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                  
                  {/* Background Pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-green-100/20 rounded-full -translate-y-16 translate-x-16"></div>
                  
                  <div className="p-6 relative z-10">
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl flex items-center justify-center text-3xl shadow-lg border-4 border-white">
                        {emoji}
                      </div>
                      <div>
                        <h3 className="font-bold text-plant-dark text-xl mb-1">{course.title}</h3>
                        <p className="text-plant-deep font-medium">50 Questions Assessment</p>
                      </div>
                    </div>

                    {/* Progress Circle */}
                    <div className="flex justify-center mb-4">
                      <div className="relative w-20 h-20">
                        <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-plant-pale"
                            stroke="currentColor"
                            strokeWidth="3"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          <path
                            className="text-green-500 transition-all duration-1000"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeDasharray={`${progressPercentage}, 100`}
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-sm font-bold text-plant-dark">{progressPercentage}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Assessment Info */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-plant-deep">Attempts:</span>
                        <span className="font-bold text-plant-dark">{progress.attempts}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-plant-deep">Best Score:</span>
                        <span className="font-bold text-green-600">{progress.bestScore > 0 ? `${Math.round((progress.bestScore / 50) * 100)}%` : 'N/A'}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-plant-deep">Last Played:</span>
                        <span className="font-bold text-plant-dark">{progress.date ? new Date(progress.date).toLocaleDateString() : 'Never'}</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button
                      className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold text-lg rounded-2xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg border border-green-500/30"
                    >
                      {progress.attempts > 0 ? 'Retake Test' : t.startTest}
                    </button>
                    </div>
                  </div>
                );
              })}
            </div>
        </div>
      </div>
    );
  }

  // Subject icon/emoji mapping for assessments
  const subjectIcons = {
    English: { emoji: '📖', Icon: BookOpen },
    Math: { emoji: '🔢', Icon: Calculator },
    Science: { emoji: '🔬', Icon: Microscope },
    Values: { emoji: '💡', Icon: Heart },
    Social: { emoji: '🌍', Icon: Globe },
    Vocational: { emoji: '🛠️', Icon: Wrench },
    Digital: { emoji: '💻', Icon: Microscope }, // Added Digital Literacy icon
  };

  const question = questions[currentQuestion];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl shadow-xl p-6">
        <h2 className="text-2xl font-bold text-plant-dark mb-4">Assessment in Progress</h2>
        <p className="text-plant-deep">Test functionality will be implemented here</p>
      </div>
    </div>
  );
};

export default AssessmentSystem;