import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { AppProvider } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Mascot from '@/components/Mascot';

// 50 robust, locally relevant Social Studies questions for Maiduguri/Borno 12-year-olds
const questions = [
  { id: '1', question: 'Who is the traditional ruler of Borno State?', options: ['Shehu of Borno', 'Oba of Lagos', 'Emir of Kano', 'Ooni of Ife'], correctAnswer: 'Shehu of Borno' },
  { id: '2', question: 'Which festival is celebrated in Maiduguri?', options: ['Durbar', 'Eyo', 'Argungu', 'Osun-Osogbo'], correctAnswer: 'Durbar' },
  { id: '3', question: 'What is the main occupation in Borno State?', options: ['Farming', 'Fishing', 'Mining', 'Banking'], correctAnswer: 'Farming' },
  { id: '4', question: 'Which river flows through Maiduguri?', options: ['Ngadda', 'Nile', 'Benue', 'Ogun'], correctAnswer: 'Ngadda' },
  { id: '5', question: 'What is the capital of Borno State?', options: ['Maiduguri', 'Kano', 'Abuja', 'Lagos'], correctAnswer: 'Maiduguri' },
  { id: '6', question: 'Which language is widely spoken in Maiduguri?', options: ['Kanuri', 'Yoruba', 'Igbo', 'Tiv'], correctAnswer: 'Kanuri' },
  { id: '7', question: 'What is the main religion in Borno State?', options: ['Islam', 'Christianity', 'Traditional', 'Buddhism'], correctAnswer: 'Islam' },
  { id: '8', question: 'Which of these is a local government area in Borno?', options: ['Jere', 'Ikeja', 'Oshodi', 'Surulere'], correctAnswer: 'Jere' },
  { id: '9', question: 'What is the main crop grown in Borno?', options: ['Millet', 'Cocoa', 'Palm Oil', 'Rubber'], correctAnswer: 'Millet' },
  { id: '10', question: 'Which of these is a local food in Maiduguri?', options: ['Tuwo', 'Pizza', 'Burger', 'Pasta'], correctAnswer: 'Tuwo' },
  { id: '11', question: 'What is the main source of water in Maiduguri?', options: ['Lake Chad', 'River Niger', 'Atlantic Ocean', 'River Benue'], correctAnswer: 'Lake Chad' },
  { id: '12', question: 'Who is responsible for making laws in Nigeria?', options: ['National Assembly', 'President', 'Governor', 'Chief Judge'], correctAnswer: 'National Assembly' },
  { id: '13', question: 'Which of these is a traditional dance in Borno?', options: ['Bura', 'Bata', 'Atilogwu', 'Ekombi'], correctAnswer: 'Bura' },
  { id: '14', question: 'What is the main means of transport in Maiduguri?', options: ['Keke Napep', 'Train', 'Ship', 'Plane'], correctAnswer: 'Keke Napep' },
  { id: '15', question: 'Which of these is a local market in Maiduguri?', options: ['Monday Market', 'Balogun Market', 'Oyingbo Market', 'Ariaria Market'], correctAnswer: 'Monday Market' },
  { id: '16', question: 'What is the main religion in Nigeria?', options: ['Christianity and Islam', 'Buddhism', 'Hinduism', 'Judaism'], correctAnswer: 'Christianity and Islam' },
  { id: '17', question: 'Who is the head of a local government?', options: ['Chairman', 'Governor', 'President', 'Minister'], correctAnswer: 'Chairman' },
  { id: '18', question: 'Which of these is a local festival in Borno?', options: ['Durbar', 'Eyo', 'Argungu', 'Osun-Osogbo'], correctAnswer: 'Durbar' },
  { id: '19', question: 'What is the main occupation of people in riverine areas?', options: ['Fishing', 'Farming', 'Trading', 'Mining'], correctAnswer: 'Fishing' },
  { id: '20', question: 'Which of these is a symbol of authority?', options: ['Staff of office', 'Book', 'Pen', 'Bell'], correctAnswer: 'Staff of office' },
  { id: '21', question: 'What is the main function of the police?', options: ['Maintain law and order', 'Teach', 'Farm', 'Trade'], correctAnswer: 'Maintain law and order' },
  { id: '22', question: 'Which of these is a right of a child?', options: ['Education', 'Driving', 'Voting', 'Drinking alcohol'], correctAnswer: 'Education' },
  { id: '23', question: 'Who is the leader of Nigeria?', options: ['President', 'Governor', 'Chairman', 'Minister'], correctAnswer: 'President' },
  { id: '24', question: 'Which of these is a local government in Borno?', options: ['Mafa', 'Ikeja', 'Oshodi', 'Surulere'], correctAnswer: 'Mafa' },
  { id: '25', question: 'What is the main function of a school?', options: ['Education', 'Farming', 'Trading', 'Mining'], correctAnswer: 'Education' },
  { id: '26', question: 'Which of these is a local river in Borno?', options: ['Ngadda', 'Nile', 'Amazon', 'Thames'], correctAnswer: 'Ngadda' },
  { id: '27', question: 'What is the main function of a hospital?', options: ['Treat sick people', 'Sell food', 'Teach', 'Farm'], correctAnswer: 'Treat sick people' },
  { id: '28', question: 'Which of these is a local hero in Maiduguri?', options: ['Shehu of Borno', 'Queen Elizabeth', 'Nelson Mandela', 'Barack Obama'], correctAnswer: 'Shehu of Borno' },
  { id: '29', question: 'What is the main function of a market?', options: ['Buy and sell goods', 'Teach', 'Farm', 'Heal'], correctAnswer: 'Buy and sell goods' },
  { id: '30', question: 'Which of these is a local government in Maiduguri?', options: ['Jere', 'Ikeja', 'Oshodi', 'Surulere'], correctAnswer: 'Jere' },
  { id: '31', question: 'What is the main function of a mosque?', options: ['Worship', 'Farm', 'Trade', 'Teach'], correctAnswer: 'Worship' },
  { id: '32', question: 'Which of these is a local food in Borno?', options: ['Tuwo', 'Pizza', 'Burger', 'Pasta'], correctAnswer: 'Tuwo' },
  { id: '33', question: 'What is the main function of a court?', options: ['Settle disputes', 'Farm', 'Trade', 'Teach'], correctAnswer: 'Settle disputes' },
  { id: '34', question: 'Which of these is a local festival in Maiduguri?', options: ['Durbar', 'Eyo', 'Argungu', 'Osun-Osogbo'], correctAnswer: 'Durbar' },
  { id: '35', question: 'What is the main function of a chief?', options: ['Lead the people', 'Farm', 'Trade', 'Teach'], correctAnswer: 'Lead the people' },
  { id: '36', question: 'Which of these is a local government in Borno?', options: ['Konduga', 'Ikeja', 'Oshodi', 'Surulere'], correctAnswer: 'Konduga' },
  { id: '37', question: 'What is the main function of a teacher?', options: ['Teach', 'Farm', 'Trade', 'Heal'], correctAnswer: 'Teach' },
  { id: '38', question: 'Which of these is a local animal in Borno?', options: ['Cow', 'Penguin', 'Kangaroo', 'Polar Bear'], correctAnswer: 'Cow' },
  { id: '39', question: 'What is the main function of a parent?', options: ['Care for children', 'Farm', 'Trade', 'Teach'], correctAnswer: 'Care for children' },
  { id: '40', question: 'Which of these is a local government in Maiduguri?', options: ['Jere', 'Ikeja', 'Oshodi', 'Surulere'], correctAnswer: 'Jere' },
  { id: '41', question: 'What is the main function of a governor?', options: ['Lead a state', 'Farm', 'Trade', 'Teach'], correctAnswer: 'Lead a state' },
  { id: '42', question: 'Which of these is a local food in Maiduguri?', options: ['Tuwo', 'Pizza', 'Burger', 'Pasta'], correctAnswer: 'Tuwo' },
  { id: '43', question: 'What is the main function of a president?', options: ['Lead a country', 'Farm', 'Trade', 'Teach'], correctAnswer: 'Lead a country' },
  { id: '44', question: 'Which of these is a local government in Borno?', options: ['Mafa', 'Ikeja', 'Oshodi', 'Surulere'], correctAnswer: 'Mafa' },
  { id: '45', question: 'What is the main function of a chairman?', options: ['Lead a local government', 'Farm', 'Trade', 'Teach'], correctAnswer: 'Lead a local government' },
  { id: '46', question: 'Which of these is a local food in Borno?', options: ['Tuwo', 'Pizza', 'Burger', 'Pasta'], correctAnswer: 'Tuwo' },
  { id: '47', question: 'What is the main function of a market woman?', options: ['Sell goods', 'Farm', 'Trade', 'Teach'], correctAnswer: 'Sell goods' },
  { id: '48', question: 'Which of these is a local government in Maiduguri?', options: ['Jere', 'Ikeja', 'Oshodi', 'Surulere'], correctAnswer: 'Jere' },
  { id: '49', question: 'What is the main function of a student?', options: ['Learn', 'Farm', 'Trade', 'Teach'], correctAnswer: 'Learn' },
  { id: '50', question: 'Which of these is a local festival in Borno?', options: ['Durbar', 'Eyo', 'Argungu', 'Osun-Osogbo'], correctAnswer: 'Durbar' },
];

function shuffle(array: string[]) {
  let arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function SocialAssessment() {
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
    return (
      <AppProvider>
        <AppLayout currentView="assessments" setCurrentView={() => {}}>
          <div className="p-8 space-y-8 font-poppins bg-white/80 rounded-3xl shadow-xl w-full max-w-4xl mx-auto">
            <Card className="rounded-xl bg-accentyellow text-mosque font-poppins">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">🏆 Social Studies Assessment Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-mosque mb-2">
                    {score}/{questions.length}
                  </div>
                  <p className="text-lg font-nunito">Your Score: {Math.round((score/questions.length) * 100)}%</p>
                </div>
                <div className="mt-6 space-y-6">
                  {questions.map((q, i) => (
                    <div key={q.id} className="border rounded-lg p-4 mb-2">
                      <div className="font-semibold">Q{i + 1}. {q.question}</div>
                      <div className="mt-2 space-y-1">
                        {q.options && q.options.map((opt, j) => (
                          <div key={j} className={
                            'px-2 py-1 rounded ' +
                            (q.correctAnswer === opt ? 'bg-green-100 font-bold' : '') +
                            (answers[q.id] === opt && answers[q.id] !== q.correctAnswer ? ' bg-red-100' : '')
                          }>
                            {String.fromCharCode(65 + j)}) {opt}
                            {q.correctAnswer === opt ? ' ✔' : ''}
                            {answers[q.id] === opt && answers[q.id] !== q.correctAnswer ? ' ✗' : ''}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <Button onClick={resetAssessment} className="w-full rounded-xl bg-mosque text-white font-bold font-poppins">
                  Try Again
                </Button>
              </CardContent>
            </Card>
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
        <div className="p-8 space-y-8 font-poppins bg-white/80 rounded-3xl shadow-xl w-full max-w-4xl mx-auto">
          <div className="flex flex-col items-center mb-4">
            <Mascot mood={mascotMood} message={mascotMessage} />
          </div>
          <button
            onClick={() => { navigate('/'); }}
            className="mb-6 px-5 py-2 rounded-xl bg-plant-medium text-white font-bold shadow hover:bg-plant-deep transition"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-3xl font-extrabold text-terracotta drop-shadow mb-4">📝 Social Studies Assessment</h1>
          <Card className="rounded-xl bg-white/90 font-poppins border-2 border-sand shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl text-terracotta font-extrabold drop-shadow">Question {currentQuestion + 1} of {questions.length}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="mb-4 font-bold text-lg">{question.question}</div>
              {question.options && (
                <div className="space-y-2 mb-6">
                  {shuffledOptions.map((opt, idx) => (
                    <label key={idx} className={`block w-full text-left px-4 py-2 rounded border cursor-pointer transition-all ${answers[question.id] === opt ? 'bg-blue-200 border-blue-600' : 'border-gray-300'} hover:bg-blue-100`}>
                      <input
                        type="radio"
                        name={`q_${question.id}`}
                        value={opt}
                        checked={answers[question.id] === opt}
                        onChange={() => handleAnswer(question.id, opt)}
                        className="mr-3"
                      />
                      {String.fromCharCode(65 + idx)}) {opt}
                    </label>
                  ))}
                </div>
              )}
              <div className="flex gap-4 mt-8">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setCurrentQuestion(q => Math.max(0, q - 1))}
                  disabled={currentQuestion === 0}
                >
                  Previous
                </Button>
                {currentQuestion < questions.length - 1 ? (
                  <Button
                    variant="default"
                    size="lg"
                    onClick={() => setCurrentQuestion(q => Math.min(questions.length - 1, q + 1))}
                    disabled={!answers[question.id]}
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    variant="default"
                    size="lg"
                    onClick={handleSubmit}
                    disabled={!answers[question.id]}
                  >
                    Submit
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    </AppProvider>
  );
} 