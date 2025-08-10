import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { AppProvider } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Mascot from '@/components/Mascot';

// 50 robust, locally relevant Math questions for Maiduguri/Borno 12-year-olds
const questions = [
  {
    id: '1',
    question: 'What is 7 + 5?',
    options: ['10', '11', '12', '13'],
    correctAnswer: '12',
  },
  {
    id: '2',
    question: 'If you buy 3 mangoes for 10 naira each, how much do you pay?',
    options: ['20 naira', '30 naira', '10 naira', '15 naira'],
    correctAnswer: '30 naira',
  },
  {
    id: '3',
    question: 'What is the product of 6 and 4?',
    options: ['24', '10', '20', '12'],
    correctAnswer: '24',
  },
  {
    id: '4',
    question: 'Which is an even number?',
    options: ['7', '9', '12', '15'],
    correctAnswer: '12',
  },
  {
    id: '5',
    question: 'What is 15 - 8?',
    options: ['7', '8', '6', '9'],
    correctAnswer: '7',
  },
  {
    id: '6',
    question: 'A bag of rice costs 5,000 naira. How much will 2 bags cost?',
    options: ['10,000 naira', '7,000 naira', '5,500 naira', '8,000 naira'],
    correctAnswer: '10,000 naira',
  },
  {
    id: '7',
    question: 'What is the sum of 25 and 17?',
    options: ['42', '32', '41', '38'],
    correctAnswer: '42',
  },
  {
    id: '8',
    question: 'If Musa has 12 goats and sells 4, how many goats does he have left?',
    options: ['8', '6', '10', '7'],
    correctAnswer: '8',
  },
  {
    id: '9',
    question: 'What is 9 x 3?',
    options: ['27', '18', '21', '24'],
    correctAnswer: '27',
  },
  {
    id: '10',
    question: 'A rectangle has length 8cm and width 3cm. What is its area?',
    options: ['24cm²', '11cm²', '22cm²', '18cm²'],
    correctAnswer: '24cm²',
  },
  {
    id: '11',
    question: 'What is the next odd number after 15?',
    options: ['17', '19', '16', '18'],
    correctAnswer: '17',
  },
  {
    id: '12',
    question: 'If a basket contains 20 oranges and 5 are bad, how many are good?',
    options: ['15', '10', '25', '5'],
    correctAnswer: '15',
  },
  {
    id: '13',
    question: 'What is 100 divided by 4?',
    options: ['25', '20', '40', '30'],
    correctAnswer: '25',
  },
  {
    id: '14',
    question: 'How many sides does a triangle have?',
    options: ['3', '4', '5', '6'],
    correctAnswer: '3',
  },
  {
    id: '15',
    question: 'If a farmer plants 5 rows of maize with 6 plants in each row, how many plants in total?',
    options: ['30', '25', '20', '35'],
    correctAnswer: '30',
  },
  {
    id: '16',
    question: 'What is the value of 50 - 23?',
    options: ['27', '17', '33', '37'],
    correctAnswer: '27',
  },
  {
    id: '17',
    question: 'Which of these is a right angle?',
    options: ['90°', '45°', '60°', '120°'],
    correctAnswer: '90°',
  },
  {
    id: '18',
    question: 'If a mat is 2m long and 1m wide, what is its area?',
    options: ['2m²', '3m²', '1m²', '4m²'],
    correctAnswer: '2m²',
  },
  {
    id: '19',
    question: 'What is the place value of 5 in 352?',
    options: ['50', '5', '500', '2'],
    correctAnswer: '50',
  },
  {
    id: '20',
    question: 'A trader sells 8 yams for 400 naira. What is the price of one yam?',
    options: ['50 naira', '40 naira', '100 naira', '25 naira'],
    correctAnswer: '50 naira',
  },
  {
    id: '21',
    question: 'What is 3/4 of 20?',
    options: ['15', '10', '12', '18'],
    correctAnswer: '15',
  },
  {
    id: '22',
    question: 'If a bicycle has 2 wheels, how many wheels do 5 bicycles have?',
    options: ['10', '7', '12', '8'],
    correctAnswer: '10',
  },
  {
    id: '23',
    question: 'What is the sum of the angles in a triangle?',
    options: ['180°', '90°', '360°', '120°'],
    correctAnswer: '180°',
  },
  {
    id: '24',
    question: 'If you share 18 sweets among 6 children, how many does each get?',
    options: ['3', '2', '6', '4'],
    correctAnswer: '3',
  },
  {
    id: '25',
    question: 'What is 5 squared?',
    options: ['25', '10', '15', '20'],
    correctAnswer: '25',
  },
  {
    id: '26',
    question: 'A football match starts at 4pm and ends at 5:30pm. How long did it last?',
    options: ['1 hour 30 minutes', '2 hours', '1 hour', '30 minutes'],
    correctAnswer: '1 hour 30 minutes',
  },
  {
    id: '27',
    question: 'What is the smallest prime number?',
    options: ['2', '1', '3', '5'],
    correctAnswer: '2',
  },
  {
    id: '28',
    question: 'If a classroom has 6 rows with 5 desks each, how many desks?',
    options: ['30', '11', '25', '36'],
    correctAnswer: '30',
  },
  {
    id: '29',
    question: 'What is 60 divided by 5?',
    options: ['12', '10', '15', '8'],
    correctAnswer: '12',
  },
  {
    id: '30',
    question: 'How many months are there in a year?',
    options: ['12', '10', '11', '13'],
    correctAnswer: '12',
  },
  {
    id: '31',
    question: 'If a bag contains 5 red balls and 7 blue balls, how many balls in total?',
    options: ['12', '10', '13', '11'],
    correctAnswer: '12',
  },
  {
    id: '32',
    question: 'What is the next multiple of 6 after 18?',
    options: ['24', '20', '30', '12'],
    correctAnswer: '24',
  },
  {
    id: '33',
    question: 'A farmer has 24 eggs and packs them in cartons of 6. How many cartons?',
    options: ['4', '6', '3', '5'],
    correctAnswer: '4',
  },
  {
    id: '34',
    question: 'What is 11 x 11?',
    options: ['121', '111', '101', '99'],
    correctAnswer: '121',
  },
  {
    id: '35',
    question: 'If a stick is 1m long, how many cm is it?',
    options: ['100cm', '10cm', '1cm', '50cm'],
    correctAnswer: '100cm',
  },
  {
    id: '36',
    question: 'What is the difference between 50 and 29?',
    options: ['21', '19', '29', '31'],
    correctAnswer: '21',
  },
  {
    id: '37',
    question: 'If you have 5 naira coins and you have 8, how much do you have?',
    options: ['40 naira', '35 naira', '45 naira', '50 naira'],
    correctAnswer: '40 naira',
  },
  {
    id: '38',
    question: 'What is the perimeter of a square with side 6cm?',
    options: ['24cm', '12cm', '18cm', '36cm'],
    correctAnswer: '24cm',
  },
  {
    id: '39',
    question: 'How many hours are there in 2 days?',
    options: ['48', '24', '36', '12'],
    correctAnswer: '48',
  },
  {
    id: '40',
    question: 'If a bus leaves Maiduguri at 8am and arrives at 11am, how many hours was the journey?',
    options: ['3', '2', '4', '5'],
    correctAnswer: '3',
  },
  {
    id: '41',
    question: 'What is 8 x 7?',
    options: ['56', '49', '64', '48'],
    correctAnswer: '56',
  },
  {
    id: '42',
    question: 'If a well is 10m deep and you climb up 2m, how much is left?',
    options: ['8m', '12m', '6m', '10m'],
    correctAnswer: '8m',
  },
  {
    id: '43',
    question: 'What is the value of 9²?',
    options: ['81', '18', '27', '72'],
    correctAnswer: '81',
  },
  {
    id: '44',
    question: 'A market woman sells 5 baskets of tomatoes with 10 tomatoes each. How many tomatoes?',
    options: ['50', '40', '55', '60'],
    correctAnswer: '50',
  },
  {
    id: '45',
    question: 'What is the next number in the sequence: 2, 4, 6, 8, ...?',
    options: ['10', '12', '14', '16'],
    correctAnswer: '10',
  },
  {
    id: '46',
    question: 'If you have 3 dozens of eggs, how many eggs do you have?',
    options: ['36', '24', '30', '12'],
    correctAnswer: '36',
  },
  {
    id: '47',
    question: 'What is 100 minus 45?',
    options: ['55', '45', '65', '35'],
    correctAnswer: '55',
  },
  {
    id: '48',
    question: 'If a rope is 15m and you cut 7m, how much is left?',
    options: ['8m', '7m', '6m', '9m'],
    correctAnswer: '8m',
  },
  {
    id: '49',
    question: 'What is the sum of 13, 7, and 10?',
    options: ['30', '27', '31', '29'],
    correctAnswer: '30',
  },
  {
    id: '50',
    question: 'A farmer shares 40 bags of beans equally among 5 friends. How many bags per friend?',
    options: ['8', '10', '5', '7'],
    correctAnswer: '8',
  },
];

function shuffle(array: string[]) {
  let arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function MathAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [mascotMood, setMascotMood] = useState<'happy' | 'celebrate' | 'encourage' | 'neutral'>('happy');
  const [mascotMessage, setMascotMessage] = useState<string>('Good luck! You can do it!');
  const navigate = useNavigate();

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    // Show confetti if correct
    const q = questions.find(q => q.id === questionId);
    if (q && answer === q.correctAnswer) {
      setShowConfetti(true);
      setMascotMood('celebrate');
      setMascotMessage('🎉 Great job! That’s correct!');
      setTimeout(() => setShowConfetti(false), 1200);
      setTimeout(() => {
        setMascotMood('happy');
        setMascotMessage('Keep going! You’re doing great!');
      }, 1800);
    } else if (q) {
      setMascotMood('encourage');
      setMascotMessage('Oops! Try the next one—you can do it!');
      setTimeout(() => {
        setMascotMood('happy');
        setMascotMessage('Keep going! You’re doing great!');
      }, 1800);
    }
  };

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    setScore(correctCount);
    setShowResults(true);
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setScore(0);
  };

  if (showResults) {
    const percentage = Math.round((score/questions.length) * 100);
    const isExcellent = percentage >= 90;
    const isGood = percentage >= 70;
    const isPassing = percentage >= 50;
    
    return (
      <AppProvider>
        <AppLayout currentView="assessments" setCurrentView={() => {}}>
          <div className="min-h-screen w-full">
            <div className="w-full space-y-6 px-6 py-4">
              {/* Results Hero Section */}
              <div className={`relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl ${
                isExcellent ? 'bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500' :
                isGood ? 'bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500' :
                isPassing ? 'bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500' :
                'bg-gradient-to-r from-red-500 via-pink-500 to-purple-500'
              }`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
                
                <div className="relative z-10 text-center">
                  <div className="mb-6">
                    <span className="text-6xl mb-4 block">
                      {isExcellent ? '🏆' : isGood ? '🎉' : isPassing ? '✅' : '💪'}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-black mb-3">
                      Assessment Complete!
                    </h1>
                    <p className="text-xl text-white/90 font-medium">
                      {isExcellent ? 'Outstanding performance! You\'re a math genius!' :
                       isGood ? 'Great job! Your math skills are impressive!' :
                       isPassing ? 'Good effort! Keep practicing your math!' :
                       'Keep practicing! Math gets easier with practice!'}
                    </p>
                  </div>
                  
                  {/* Score Display */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                      <div className="text-3xl font-black">{score}</div>
                      <div className="text-sm text-white/80 font-medium">Correct</div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                      <div className="text-3xl font-black">{questions.length}</div>
                      <div className="text-sm text-white/80 font-medium">Total</div>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                      <div className="text-3xl font-black">{percentage}%</div>
                      <div className="text-sm text-white/80 font-medium">Score</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => navigate('/')}
                  className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  ← Back to Dashboard
                </button>
                <Button 
                  onClick={resetAssessment} 
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Try Again 🔄
                </Button>
              </div>

              {/* Detailed Results */}
              <Card className="w-full bg-white/95 backdrop-blur-sm shadow-2xl border border-gray-200 rounded-3xl overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
                  <CardTitle className="text-3xl font-black text-gray-900 flex items-center gap-3">
                    <span className="text-4xl">📊</span>
                    Detailed Results
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="p-8">
                  <div className="space-y-6">
                    {questions.map((q, i) => {
                      const userAnswer = answers[q.id];
                      const isCorrect = userAnswer === q.correctAnswer;
                      
                      return (
                        <div key={q.id} className={`p-6 rounded-2xl border-2 ${
                          isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                        }`}>
                          <div className="flex items-start gap-4 mb-4">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                              isCorrect ? 'bg-green-500' : 'bg-red-500'
                            }`}>
                              {i + 1}
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-gray-900 mb-3">
                                {q.question}
                              </h3>
                              
                              {q.options && (
                                <div className="space-y-2">
                                  {q.options.map((opt, j) => {
                                    const isSelected = userAnswer === opt;
                                    const isRightAnswer = q.correctAnswer === opt;
                                    
                                    return (
                                      <div key={j} className={`p-3 rounded-xl border-2 ${
                                        isRightAnswer ? 'bg-green-100 border-green-300' :
                                        isSelected && !isCorrect ? 'bg-red-100 border-red-300' :
                                        'bg-gray-50 border-gray-200'
                                      }`}>
                                        <div className="flex items-center gap-3">
                                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                                            isRightAnswer ? 'bg-green-500 text-white' :
                                            isSelected && !isCorrect ? 'bg-red-500 text-white' :
                                            'bg-gray-300 text-gray-600'
                                          }`}>
                                            {String.fromCharCode(65 + j)}
                                          </span>
                                          <span className="font-medium">{opt}</span>
                                          {isRightAnswer && <span className="text-green-600 font-bold">✓ Correct</span>}
                                          {isSelected && !isCorrect && <span className="text-red-600 font-bold">✗ Your Answer</span>}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </AppLayout>
      </AppProvider>
    );
  }

  const question = questions[currentQuestion];
  // Shuffle options for this render, but keep the same order for this question instance
  const [shuffledOptions, setShuffledOptions] = useState<string[]>(() => question.options ? shuffle(question.options) : []);
  
  useEffect(() => {
    setShuffledOptions(question.options ? shuffle(question.options) : []);
  }, [currentQuestion]);

  return (
    <AppProvider>
      <AppLayout currentView="assessments" setCurrentView={() => {}}>
        <div className="min-h-screen w-full">
          <div className="w-full space-y-6 px-6 py-4">
            {/* Hero Section */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 p-8 text-white shadow-2xl">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-4xl md:text-5xl font-black mb-3 flex items-center gap-3">
                      <span className="text-5xl">📝</span>
                      Mathematics Assessment
                    </h1>
                    <p className="text-xl text-white/90 font-medium">
                      Test your mathematical skills with 50 comprehensive questions
                    </p>
                  </div>
                  <div className="hidden md:block">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                      <span className="text-3xl">🔢</span>
                    </div>
                  </div>
                </div>
                
                {/* Progress Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20">
                    <div className="text-2xl font-bold">{currentQuestion + 1}</div>
                    <div className="text-sm text-white/80 font-medium">Current</div>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20">
                    <div className="text-2xl font-bold">{questions.length}</div>
                    <div className="text-sm text-white/80 font-medium">Total</div>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20">
                    <div className="text-2xl font-bold">{Object.keys(answers).length}</div>
                    <div className="text-sm text-white/80 font-medium">Answered</div>
                  </div>
                  <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20">
                    <div className="text-2xl font-bold">{Math.round((Object.keys(answers).length / questions.length) * 100)}%</div>
                    <div className="text-sm text-white/80 font-medium">Progress</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                ← Back to Dashboard
              </button>
              <div className="flex items-center gap-4">
                <Mascot mood={mascotMood} message={mascotMessage} />
              </div>
            </div>

            {/* Question Card */}
            <Card className="w-full bg-white/95 backdrop-blur-sm shadow-2xl border border-gray-200 rounded-3xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-3xl font-black text-gray-900">
                    Question {currentQuestion + 1} of {questions.length}
                  </CardTitle>
                  <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-xl px-4 py-2">
                    <span className="text-2xl">⏱️</span>
                    <span className="font-bold text-gray-900">Mathematics</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="p-8">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 leading-relaxed">
                    {question.question}
                  </h2>
                  
                  {question.options && (
                    <div className="space-y-4">
                      {shuffledOptions.map((opt, idx) => (
                        <label 
                          key={idx} 
                          className={`block w-full p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                            answers[question.id] === opt 
                              ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white border-green-500 shadow-lg shadow-green-500/25' 
                              : 'bg-white text-gray-700 border-gray-200 hover:border-green-300 hover:shadow-md'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q_${question.id}`}
                            value={opt}
                            checked={answers[question.id] === opt}
                            onChange={() => handleAnswer(question.id, opt)}
                            className="sr-only"
                          />
                          <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${
                              answers[question.id] === opt 
                                ? 'bg-white text-green-600 border-white' 
                                : 'bg-gray-100 text-gray-500 border-gray-300'
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </div>
                            <span className="text-lg font-semibold">{opt}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Navigation Buttons */}
                <div className="flex gap-6 justify-between">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setCurrentQuestion(q => Math.max(0, q - 1))}
                    disabled={currentQuestion === 0}
                    className="px-8 py-4 text-lg font-bold rounded-2xl border-2 hover:bg-gray-50"
                  >
                    ← Previous
                  </Button>
                  
                  {currentQuestion < questions.length - 1 ? (
                    <Button
                      variant="default"
                      size="lg"
                      onClick={() => setCurrentQuestion(q => Math.min(questions.length - 1, q + 1))}
                      disabled={!answers[question.id]}
                      className="px-8 py-4 text-lg font-bold rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg"
                    >
                      Next →
                    </Button>
                  ) : (
                    <Button
                      variant="default"
                      size="lg"
                      onClick={handleSubmit}
                      disabled={!answers[question.id]}
                      className="px-8 py-4 text-lg font-bold rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg"
                    >
                      Submit Assessment 🎯
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AppLayout>
    </AppProvider>
  );
} 