import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { AppProvider } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Mascot from '@/components/Mascot';

// 50 robust, locally relevant Basic Science questions for Maiduguri/Borno 12-year-olds
const questions = [
  { id: '1', question: 'What is the main source of water in Maiduguri?', options: ['Lake Chad', 'River Niger', 'Atlantic Ocean', 'River Benue'], correctAnswer: 'Lake Chad' },
  { id: '2', question: 'Which animal is commonly reared in Borno State?', options: ['Goat', 'Penguin', 'Camel', 'Kangaroo'], correctAnswer: 'Goat' },
  { id: '3', question: 'What do plants need to make food?', options: ['Sunlight', 'Salt', 'Sand', 'Plastic'], correctAnswer: 'Sunlight' },
  { id: '4', question: 'Which of these is a solid?', options: ['Stone', 'Water', 'Air', 'Oil'], correctAnswer: 'Stone' },
  { id: '5', question: 'What is the function of roots in plants?', options: ['Absorb water', 'Make food', 'Fly', 'Produce sound'], correctAnswer: 'Absorb water' },
  { id: '6', question: 'Which part of the body is used for seeing?', options: ['Eyes', 'Ears', 'Nose', 'Mouth'], correctAnswer: 'Eyes' },
  { id: '7', question: 'What do we breathe in to stay alive?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Smoke'], correctAnswer: 'Oxygen' },
  { id: '8', question: 'Which of these is a source of energy?', options: ['Food', 'Stone', 'Plastic', 'Sand'], correctAnswer: 'Food' },
  { id: '9', question: 'What is the boiling point of water?', options: ['100°C', '0°C', '50°C', '25°C'], correctAnswer: '100°C' },
  { id: '10', question: 'Which organ pumps blood in the body?', options: ['Heart', 'Liver', 'Lung', 'Stomach'], correctAnswer: 'Heart' },
  { id: '11', question: 'Which of these is a renewable resource?', options: ['Sunlight', 'Coal', 'Petrol', 'Plastic'], correctAnswer: 'Sunlight' },
  { id: '12', question: 'What is the process by which plants make food?', options: ['Photosynthesis', 'Digestion', 'Respiration', 'Evaporation'], correctAnswer: 'Photosynthesis' },
  { id: '13', question: 'Which of these is a local tree in Borno?', options: ['Baobab', 'Pine', 'Maple', 'Oak'], correctAnswer: 'Baobab' },
  { id: '14', question: 'What do we use to measure temperature?', options: ['Thermometer', 'Barometer', 'Ruler', 'Clock'], correctAnswer: 'Thermometer' },
  { id: '15', question: 'Which of these is a healthy habit?', options: ['Washing hands', 'Eating only sweets', 'Not sleeping', 'Skipping breakfast'], correctAnswer: 'Washing hands' },
  { id: '16', question: 'What is the largest planet in our solar system?', options: ['Jupiter', 'Earth', 'Mars', 'Venus'], correctAnswer: 'Jupiter' },
  { id: '17', question: 'Which of these is a source of protein?', options: ['Beans', 'Sugar', 'Salt', 'Oil'], correctAnswer: 'Beans' },
  { id: '18', question: 'What is the main function of leaves?', options: ['Make food', 'Absorb water', 'Store food', 'Support plant'], correctAnswer: 'Make food' },
  { id: '19', question: 'Which of these is a disease spread by mosquitoes?', options: ['Malaria', 'Cough', 'Measles', 'Diabetes'], correctAnswer: 'Malaria' },
  { id: '20', question: 'What is the main source of light during the day?', options: ['Sun', 'Moon', 'Stars', 'Lamp'], correctAnswer: 'Sun' },
  { id: '21', question: 'Which of these is a simple machine?', options: ['Lever', 'Car', 'Fan', 'Radio'], correctAnswer: 'Lever' },
  { id: '22', question: 'What is the main use of a hoe?', options: ['Farming', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Farming' },
  { id: '23', question: 'Which of these is a liquid?', options: ['Water', 'Stone', 'Air', 'Sand'], correctAnswer: 'Water' },
  { id: '24', question: 'What is the main function of the skeleton?', options: ['Support body', 'Digest food', 'Pump blood', 'Breathe'], correctAnswer: 'Support body' },
  { id: '25', question: 'Which of these is a source of clean water?', options: ['Borehole', 'Gutter', 'Pond', 'Sewage'], correctAnswer: 'Borehole' },
  { id: '26', question: 'What is the main cause of soil erosion?', options: ['Rain', 'Sun', 'Wind', 'Snow'], correctAnswer: 'Rain' },
  { id: '27', question: 'Which of these is a local food in Maiduguri?', options: ['Tuwo', 'Pizza', 'Burger', 'Pasta'], correctAnswer: 'Tuwo' },
  { id: '28', question: 'What is the main function of the lungs?', options: ['Breathing', 'Pumping blood', 'Digesting food', 'Hearing'], correctAnswer: 'Breathing' },
  { id: '29', question: 'Which of these is a conductor of electricity?', options: ['Copper', 'Plastic', 'Wood', 'Rubber'], correctAnswer: 'Copper' },
  { id: '30', question: 'What is the main source of salt in Borno?', options: ['Lake Chad', 'River Niger', 'Ocean', 'Rain'], correctAnswer: 'Lake Chad' },
  { id: '31', question: 'Which of these is a sense organ?', options: ['Ear', 'Bone', 'Muscle', 'Vein'], correctAnswer: 'Ear' },
  { id: '32', question: 'What is the main function of the brain?', options: ['Control body', 'Pump blood', 'Digest food', 'Filter blood'], correctAnswer: 'Control body' },
  { id: '33', question: 'Which of these is a source of carbohydrates?', options: ['Rice', 'Salt', 'Oil', 'Water'], correctAnswer: 'Rice' },
  { id: '34', question: 'What is the main use of a well?', options: ['Fetching water', 'Cooking', 'Sleeping', 'Farming'], correctAnswer: 'Fetching water' },
  { id: '35', question: 'Which of these is a harmful practice?', options: ['Open defecation', 'Washing hands', 'Eating fruits', 'Drinking clean water'], correctAnswer: 'Open defecation' },
  { id: '36', question: 'What is the main function of the skin?', options: ['Protect body', 'Pump blood', 'Digest food', 'Hear sound'], correctAnswer: 'Protect body' },
  { id: '37', question: 'Which of these is a source of vitamin C?', options: ['Orange', 'Salt', 'Rice', 'Oil'], correctAnswer: 'Orange' },
  { id: '38', question: 'What is the main source of air pollution in cities?', options: ['Smoke', 'Rain', 'Sun', 'Wind'], correctAnswer: 'Smoke' },
  { id: '39', question: 'Which of these is a local animal in Borno?', options: ['Cow', 'Penguin', 'Kangaroo', 'Polar Bear'], correctAnswer: 'Cow' },
  { id: '40', question: 'What is the main function of the heart?', options: ['Pump blood', 'Digest food', 'Hear sound', 'See'], correctAnswer: 'Pump blood' },
  { id: '41', question: 'Which of these is a source of clean energy?', options: ['Solar', 'Coal', 'Diesel', 'Kerosene'], correctAnswer: 'Solar' },
  { id: '42', question: 'What is the main use of a stethoscope?', options: ['Check heartbeat', 'Cook food', 'Write', 'Dig'], correctAnswer: 'Check heartbeat' },
  { id: '43', question: 'Which of these is a local fruit in Maiduguri?', options: ['Mango', 'Apple', 'Banana', 'Pineapple'], correctAnswer: 'Mango' },
  { id: '44', question: 'What is the main function of the nose?', options: ['Smell', 'See', 'Hear', 'Taste'], correctAnswer: 'Smell' },
  { id: '45', question: 'Which of these is a source of fibre?', options: ['Vegetables', 'Salt', 'Oil', 'Sugar'], correctAnswer: 'Vegetables' },
  { id: '46', question: 'What is the main use of a microscope?', options: ['See small things', 'Cook', 'Write', 'Dig'], correctAnswer: 'See small things' },
  { id: '47', question: 'Which of these is a local source of protein?', options: ['Beans', 'Sugar', 'Salt', 'Oil'], correctAnswer: 'Beans' },
  { id: '48', question: 'What is the main function of the tongue?', options: ['Taste', 'See', 'Hear', 'Smell'], correctAnswer: 'Taste' },
  { id: '49', question: 'Which of these is a source of iron?', options: ['Meat', 'Salt', 'Oil', 'Sugar'], correctAnswer: 'Meat' },
  { id: '50', question: 'What is the main function of the ear?', options: ['Hear', 'See', 'Taste', 'Smell'], correctAnswer: 'Hear' },
];

function shuffle(array: any[]) {
  let arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function ScienceAssessment() {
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
                      {isExcellent ? 'Outstanding performance! You\'re a science genius!' :
                       isGood ? 'Great job! Your scientific knowledge is impressive!' :
                       isPassing ? 'Good effort! Keep exploring the world of science!' :
                       'Keep learning! Science is all around us!'}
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
                      Basic Science Assessment
                    </h1>
                    <p className="text-xl text-white/90 font-medium">
                      Test your scientific knowledge with 50 comprehensive questions
                    </p>
                  </div>
                  <div className="hidden md:block">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                      <span className="text-3xl">🔬</span>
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
                    <span className="font-bold text-gray-900">Basic Science</span>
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