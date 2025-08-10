import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { AppProvider } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
// @ts-ignore
import ReactConfetti from 'react-confetti';
import Mascot from '@/components/Mascot';

// 50 robust, locally relevant English questions for Maiduguri/Borno 12-year-olds
const questions = [
  {
    id: '1',
    type: 'multiple-choice',
    question: 'What is the capital city of Borno State?',
    options: ['Maiduguri', 'Kano', 'Lagos', 'Abuja'],
    correctAnswer: 'Maiduguri',
    context: 'Local geography'
  },
  {
    id: '2',
    type: 'multiple-choice',
    question: 'Which of these is a local food in Maiduguri?',
    options: ['Pizza', 'Tuwo', 'Burger', 'Pasta'],
    correctAnswer: 'Tuwo',
    context: 'Local foods'
  },
  {
    id: '3',
    type: 'multiple-choice',
    question: 'The traditional greeting in Kanuri is ______.',
    options: ['Kachalla', 'Sannu', 'Hello', 'Barka'],
    correctAnswer: 'Kachalla',
    context: 'Local language'
  },
  {
    id: '4',
    type: 'multiple-choice',
    question: 'Which animal is commonly found in Maiduguri?',
    options: ['Penguin', 'Goat', 'Kangaroo', 'Polar Bear'],
    correctAnswer: 'Goat',
    context: 'Local animals'
  },
  {
    id: '5',
    type: 'multiple-choice',
    question: 'What is the plural of “child”?',
    options: ['Childs', 'Children', 'Childes', 'Childer'],
    correctAnswer: 'Children',
    context: 'Grammar'
  },
  {
    id: '6',
    type: 'multiple-choice',
    question: 'Which is a verb?',
    options: ['Run', 'Book', 'Red', 'Table'],
    correctAnswer: 'Run',
    context: 'Grammar'
  },
  {
    id: '7',
    type: 'multiple-choice',
    question: 'Which is an adjective?',
    options: ['Happy', 'Goat', 'Maiduguri', 'Eat'],
    correctAnswer: 'Happy',
    context: 'Grammar'
  },
  {
    id: '8',
    type: 'multiple-choice',
    question: 'What is the opposite of “big”?',
    options: ['Small', 'Tall', 'Wide', 'Long'],
    correctAnswer: 'Small',
    context: 'Vocabulary'
  },
  {
    id: '9',
    type: 'multiple-choice',
    question: 'Which of these is a pronoun?',
    options: ['She', 'Market', 'Red', 'Cook'],
    correctAnswer: 'She',
    context: 'Grammar'
  },
  {
    id: '10',
    type: 'multiple-choice',
    question: 'Which is a local festival in Maiduguri?',
    options: ['Durbar', 'Christmas', 'Halloween', 'Easter'],
    correctAnswer: 'Durbar',
    context: 'Local festivals'
  },
  {
    id: '11',
    type: 'multiple-choice',
    question: 'What do you use to write?',
    options: ['Pen', 'Plate', 'Spoon', 'Cup'],
    correctAnswer: 'Pen',
    context: 'Vocabulary'
  },
  {
    id: '12',
    type: 'multiple-choice',
    question: 'Which is a noun?',
    options: ['School', 'Quickly', 'Red', 'Eat'],
    correctAnswer: 'School',
    context: 'Grammar'
  },
  {
    id: '13',
    type: 'multiple-choice',
    question: 'What is the correct past tense of “go”?',
    options: ['Goed', 'Went', 'Go', 'Going'],
    correctAnswer: 'Went',
    context: 'Grammar'
  },
  {
    id: '14',
    type: 'multiple-choice',
    question: 'Which is a local market in Maiduguri?',
    options: ['Monday Market', 'Central Park', 'Supermart', 'City Mall'],
    correctAnswer: 'Monday Market',
    context: 'Local places'
  },
  {
    id: '15',
    type: 'multiple-choice',
    question: 'Which is a fruit?',
    options: ['Mango', 'Rice', 'Salt', 'Bread'],
    correctAnswer: 'Mango',
    context: 'Vocabulary'
  },
  {
    id: '16',
    type: 'multiple-choice',
    question: 'What is the correct article: “___ apple”?',
    options: ['A', 'An', 'The', 'On'],
    correctAnswer: 'An',
    context: 'Grammar'
  },
  {
    id: '17',
    type: 'multiple-choice',
    question: 'Which is a correct greeting?',
    options: ['Good morning', 'Goat morning', 'Good mango', 'Good market'],
    correctAnswer: 'Good morning',
    context: 'Vocabulary'
  },
  {
    id: '18',
    type: 'multiple-choice',
    question: 'What is the correct plural of “box”?',
    options: ['Boxs', 'Boxes', 'Boxies', 'Boxen'],
    correctAnswer: 'Boxes',
    context: 'Grammar'
  },
  {
    id: '19',
    type: 'multiple-choice',
    question: 'Which is a local river in Borno?',
    options: ['Ngadda', 'Nile', 'Amazon', 'Thames'],
    correctAnswer: 'Ngadda',
    context: 'Local geography'
  },
  {
    id: '20',
    type: 'multiple-choice',
    question: 'What is the correct preposition: “The cat is ___ the table.”',
    options: ['On', 'In', 'At', 'By'],
    correctAnswer: 'On',
    context: 'Grammar'
  },
  // Continue with 30 more robust, locally relevant questions
  {
    id: '21',
    type: 'multiple-choice',
    question: 'Which is a synonym for “happy”?',
    options: ['Sad', 'Glad', 'Angry', 'Tired'],
    correctAnswer: 'Glad',
    context: 'Vocabulary'
  },
  {
    id: '22',
    type: 'multiple-choice',
    question: 'What is the correct pronoun: “___ are going to the market.”',
    options: ['He', 'We', 'It', 'She'],
    correctAnswer: 'We',
    context: 'Grammar'
  },
  {
    id: '23',
    type: 'multiple-choice',
    question: 'Which is a local hero in Maiduguri?',
    options: ['Shehu of Borno', 'Queen Elizabeth', 'Nelson Mandela', 'Barack Obama'],
    correctAnswer: 'Shehu of Borno',
    context: 'Local heroes'
  },
  {
    id: '24',
    type: 'multiple-choice',
    question: 'What is the correct conjunction: “I like tuwo ___ masa.”',
    options: ['and', 'but', 'or', 'because'],
    correctAnswer: 'and',
    context: 'Grammar'
  },
  {
    id: '25',
    type: 'multiple-choice',
    question: 'Which is a correct sentence?',
    options: ['i go to school', 'I go to school.', 'Go I to school.', 'School I go.'],
    correctAnswer: 'I go to school.',
    context: 'Grammar'
  },
  {
    id: '26',
    type: 'multiple-choice',
    question: 'What is the correct past tense of “eat”?',
    options: ['Eated', 'Ate', 'Eating', 'Eats'],
    correctAnswer: 'Ate',
    context: 'Grammar'
  },
  {
    id: '27',
    type: 'multiple-choice',
    question: 'Which is a local proverb?',
    options: ['A stitch in time saves nine.', 'Unity is strength.', 'Actions speak louder than words.', 'Honesty is the best policy.'],
    correctAnswer: 'Unity is strength.',
    context: 'Local proverbs'
  },
  {
    id: '28',
    type: 'multiple-choice',
    question: 'What is the correct preposition: “The goat is ___ the house.”',
    options: ['under', 'beside', 'on', 'in'],
    correctAnswer: 'beside',
    context: 'Grammar'
  },
  {
    id: '29',
    type: 'multiple-choice',
    question: 'Which is a correct friendly letter opening?',
    options: ['Dear Musa,', 'Hello', 'Hey', 'My name is'],
    correctAnswer: 'Dear Musa,',
    context: 'Writing'
  },
  {
    id: '30',
    type: 'multiple-choice',
    question: 'Which is a correct closing for a letter?',
    options: ['Your friend,', 'Bye', 'See you', 'From'],
    correctAnswer: 'Your friend,',
    context: 'Writing'
  },
  {
    id: '31',
    type: 'multiple-choice',
    question: 'What is the correct plural of “goat”?',
    options: ['Goats', 'Goates', 'Goaties', 'Goat'],
    correctAnswer: 'Goats',
    context: 'Grammar'
  },
  {
    id: '32',
    type: 'multiple-choice',
    question: 'Which is a local plant in Maiduguri?',
    options: ['Baobab', 'Pine', 'Maple', 'Oak'],
    correctAnswer: 'Baobab',
    context: 'Local plants'
  },
  {
    id: '33',
    type: 'multiple-choice',
    question: 'What is the correct verb: “She ___ water every day.”',
    options: ['fetch', 'fetches', 'fetching', 'fetched'],
    correctAnswer: 'fetches',
    context: 'Grammar'
  },
  {
    id: '34',
    type: 'multiple-choice',
    question: 'Which is a correct question?',
    options: ['Where you go?', 'Where are you going?', 'Where going you?', 'You where going?'],
    correctAnswer: 'Where are you going?',
    context: 'Grammar'
  },
  {
    id: '35',
    type: 'multiple-choice',
    question: 'Which is a local story character?',
    options: ['Amina', 'Harry Potter', 'Cinderella', 'Spiderman'],
    correctAnswer: 'Amina',
    context: 'Local stories'
  },
  {
    id: '36',
    type: 'multiple-choice',
    question: 'What is the correct form: “I ___ to school yesterday.”',
    options: ['go', 'goes', 'went', 'going'],
    correctAnswer: 'went',
    context: 'Grammar'
  },
  {
    id: '37',
    type: 'multiple-choice',
    question: 'Which is a correct exclamation?',
    options: ['Wow!', 'Goat!', 'Book!', 'Rice!'],
    correctAnswer: 'Wow!',
    context: 'Grammar'
  },
  {
    id: '38',
    type: 'multiple-choice',
    question: 'What is the correct pronoun: “___ is my friend.”',
    options: ['He', 'She', 'It', 'They'],
    correctAnswer: 'She',
    context: 'Grammar'
  },
  {
    id: '39',
    type: 'multiple-choice',
    question: 'Which is a local animal used for farming?',
    options: ['Goat', 'Cow', 'Dog', 'Cat'],
    correctAnswer: 'Cow',
    context: 'Local animals'
  },
  {
    id: '40',
    type: 'multiple-choice',
    question: 'What is the correct conjunction: “Fatima likes rice ___ beans.”',
    options: ['and', 'but', 'or', 'because'],
    correctAnswer: 'and',
    context: 'Grammar'
  },
  {
    id: '41',
    type: 'multiple-choice',
    question: 'Which is a correct sentence?',
    options: ['The sun is hot.', 'hot is sun the', 'Sun hot is the.', 'Is the sun hot.'],
    correctAnswer: 'The sun is hot.',
    context: 'Grammar'
  },
  {
    id: '42',
    type: 'multiple-choice',
    question: 'What is the correct past tense of “read”?',
    options: ['Read', 'Reading', 'Reads', 'Red'],
    correctAnswer: 'Read',
    context: 'Grammar'
  },
  {
    id: '43',
    type: 'multiple-choice',
    question: 'Which is a local fruit in Maiduguri?',
    options: ['Mango', 'Apple', 'Banana', 'Pineapple'],
    correctAnswer: 'Mango',
    context: 'Local foods'
  },
  {
    id: '44',
    type: 'multiple-choice',
    question: 'What is the correct article: “___ egg”?',
    options: ['A', 'An', 'The', 'On'],
    correctAnswer: 'An',
    context: 'Grammar'
  },
  {
    id: '45',
    type: 'multiple-choice',
    question: 'Which is a correct closing for a letter?',
    options: ['Yours sincerely,', 'Bye', 'See you', 'From'],
    correctAnswer: 'Yours sincerely,',
    context: 'Writing'
  },
  {
    id: '46',
    type: 'multiple-choice',
    question: 'Which is a local place in Maiduguri?',
    options: ['Monday Market', 'Central Park', 'Supermart', 'City Mall'],
    correctAnswer: 'Monday Market',
    context: 'Local places'
  },
  {
    id: '47',
    type: 'multiple-choice',
    question: 'What is the correct verb: “They ___ football every day.”',
    options: ['play', 'plays', 'playing', 'played'],
    correctAnswer: 'play',
    context: 'Grammar'
  },
  {
    id: '48',
    type: 'multiple-choice',
    question: 'Which is a correct question?',
    options: ['Are you coming?', 'You are coming?', 'Coming you are?', 'Are coming you?'],
    correctAnswer: 'Are you coming?',
    context: 'Grammar'
  },
  {
    id: '49',
    type: 'multiple-choice',
    question: 'Which is a local proverb?',
    options: ['Unity is strength.', 'Time is money.', 'Practice makes perfect.', 'Knowledge is power.'],
    correctAnswer: 'Unity is strength.',
    context: 'Local proverbs'
  },
  {
    id: '50',
    type: 'multiple-choice',
    question: 'What is the correct preposition: “The book is ___ the table.”',
    options: ['on', 'in', 'at', 'by'],
    correctAnswer: 'on',
    context: 'Grammar'
  }
];

function shuffle<T>(array: T[]): T[] {
  let arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function EnglishAssessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [mascotMood, setMascotMood] = useState<'happy' | 'celebrate' | 'encourage' | 'neutral'>('happy');
  const [mascotMessage, setMascotMessage] = useState<string>('Good luck! You can do it!');
  const navigate = useNavigate();

  const confettiColors = ['#FDE68A', '#F59E42', '#A7F3D0', '#FCD34D', '#fff', '#065F46'];

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
    // Show confetti if correct
    const q = questions.find(q => q.id === questionId);
    if (q && answer === q.correctAnswer) {
      setShowConfetti(true);
      setMascotMood('celebrate');
      setMascotMessage('🎉 Great job! That\'s correct!');
      setTimeout(() => setShowConfetti(false), 1200);
      setTimeout(() => {
        setMascotMood('happy');
        setMascotMessage('Keep going! You\'re doing great!');
      }, 1800);
    } else if (q) {
      setMascotMood('encourage');
      setMascotMessage('Oops! Try the next one—you can do it!');
      setTimeout(() => {
        setMascotMood('happy');
        setMascotMessage('Keep going! You\'re doing great!');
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
                      {isExcellent ? 'Outstanding performance! You\'re a star!' :
                       isGood ? 'Great job! You\'ve done very well!' :
                       isPassing ? 'Good effort! Keep learning and improving!' :
                       'Keep practicing! You\'ll get better with time!'}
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
        {showConfetti && (
          <ReactConfetti
            width={window.innerWidth}
            height={window.innerHeight}
            numberOfPieces={120}
            recycle={false}
            colors={confettiColors}
            style={{ position: 'fixed', top: 0, left: 0, zIndex: 9999, pointerEvents: 'none' }}
          />
        )}
        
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
                      English Assessment
                    </h1>
                    <p className="text-xl text-white/90 font-medium">
                      Test your English knowledge with 50 comprehensive questions
                    </p>
                  </div>
                  <div className="hidden md:block">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                      <span className="text-3xl">📖</span>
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
                    <span className="font-bold text-gray-900">English</span>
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