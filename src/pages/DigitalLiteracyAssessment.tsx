import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { AppProvider } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Mascot from '@/components/Mascot';

// 50 robust, locally relevant Digital Literacy questions for Maiduguri/Borno 12-year-olds
const questions = [
  { id: '1', question: 'What is a computer?', options: ['An electronic device', 'A type of food', 'A farm tool', 'A musical instrument'], correctAnswer: 'An electronic device' },
  { id: '2', question: 'Which device is used to type letters?', options: ['Keyboard', 'Mouse', 'Monitor', 'Speaker'], correctAnswer: 'Keyboard' },
  { id: '3', question: 'What is the internet?', options: ['A global network', 'A local market', 'A type of food', 'A river'], correctAnswer: 'A global network' },
  { id: '4', question: 'Which of these is a search engine?', options: ['Google', 'Facebook', 'WhatsApp', 'Instagram'], correctAnswer: 'Google' },
  { id: '5', question: 'What do you use to draw on a computer?', options: ['Mouse', 'Keyboard', 'Speaker', 'Printer'], correctAnswer: 'Mouse' },
  { id: '6', question: 'Which of these is used to print documents?', options: ['Printer', 'Monitor', 'Keyboard', 'Mouse'], correctAnswer: 'Printer' },
  { id: '7', question: 'What is the main use of a flash drive?', options: ['Store files', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Store files' },
  { id: '8', question: 'Which of these is a type of computer?', options: ['Laptop', 'Television', 'Radio', 'Fan'], correctAnswer: 'Laptop' },
  { id: '9', question: 'What is the main function of a monitor?', options: ['Display information', 'Print documents', 'Type letters', 'Store files'], correctAnswer: 'Display information' },
  { id: '10', question: 'Which of these is a local use of computers in Maiduguri?', options: ['School records', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'School records' },
  { id: '11', question: 'What is the main use of a mouse?', options: ['Control pointer', 'Print documents', 'Type letters', 'Store files'], correctAnswer: 'Control pointer' },
  { id: '12', question: 'Which of these is a digital device?', options: ['Tablet', 'Plate', 'Cup', 'Spoon'], correctAnswer: 'Tablet' },
  { id: '13', question: 'What is the main function of a password?', options: ['Protect accounts', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Protect accounts' },
  { id: '14', question: 'Which of these is a safe online practice?', options: ['Don’t share passwords', 'Share passwords', 'Click all links', 'Meet strangers'], correctAnswer: 'Don’t share passwords' },
  { id: '15', question: 'What is the main use of a smartphone?', options: ['Make calls', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Make calls' },
  { id: '16', question: 'Which of these is a local internet provider?', options: ['MTN', 'Coca-Cola', 'Dangote', 'Nestle'], correctAnswer: 'MTN' },
  { id: '17', question: 'What is the main function of an email?', options: ['Send messages', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Send messages' },
  { id: '18', question: 'Which of these is a social media platform?', options: ['Facebook', 'Microsoft Word', 'Excel', 'PowerPoint'], correctAnswer: 'Facebook' },
  { id: '19', question: 'What is the main use of a password?', options: ['Protect accounts', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Protect accounts' },
  { id: '20', question: 'Which of these is a local cybercafe use?', options: ['Internet browsing', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'Internet browsing' },
  { id: '21', question: 'What is the main function of a speaker?', options: ['Produce sound', 'Print documents', 'Type letters', 'Store files'], correctAnswer: 'Produce sound' },
  { id: '22', question: 'Which of these is a type of software?', options: ['Microsoft Word', 'Rice', 'Salt', 'Oil'], correctAnswer: 'Microsoft Word' },
  { id: '23', question: 'What is the main use of a browser?', options: ['Access websites', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Access websites' },
  { id: '24', question: 'Which of these is a local digital skill?', options: ['Typing', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'Typing' },
  { id: '25', question: 'What is the main function of a webcam?', options: ['Take pictures', 'Print documents', 'Type letters', 'Store files'], correctAnswer: 'Take pictures' },
  { id: '26', question: 'Which of these is a safe way to use the internet?', options: ['Don’t talk to strangers', 'Share passwords', 'Click all links', 'Meet strangers'], correctAnswer: 'Don’t talk to strangers' },
  { id: '27', question: 'What is the main use of a file?', options: ['Store information', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Store information' },
  { id: '28', question: 'Which of these is a local use of digital devices?', options: ['School work', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'School work' },
  { id: '29', question: 'What is the main function of a scanner?', options: ['Copy documents', 'Print documents', 'Type letters', 'Store files'], correctAnswer: 'Copy documents' },
  { id: '30', question: 'Which of these is a type of file?', options: ['Document', 'Plate', 'Cup', 'Spoon'], correctAnswer: 'Document' },
  { id: '31', question: 'What is the main use of a projector?', options: ['Display images', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Display images' },
  { id: '32', question: 'Which of these is a local digital business?', options: ['POS agent', 'Farmer', 'Fisherman', 'Tailor'], correctAnswer: 'POS agent' },
  { id: '33', question: 'What is the main function of antivirus software?', options: ['Protect computer', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Protect computer' },
  { id: '34', question: 'Which of these is a local use of the internet?', options: ['Research', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'Research' },
  { id: '35', question: 'What is the main use of a password?', options: ['Protect accounts', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Protect accounts' },
  { id: '36', question: 'Which of these is a type of network?', options: ['LAN', 'Rice', 'Salt', 'Oil'], correctAnswer: 'LAN' },
  { id: '37', question: 'What is the main function of a modem?', options: ['Connect to internet', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Connect to internet' },
  { id: '38', question: 'Which of these is a local use of mobile phones?', options: ['Mobile banking', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'Mobile banking' },
  { id: '39', question: 'What is the main use of a spreadsheet?', options: ['Calculate', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Calculate' },
  { id: '40', question: 'Which of these is a local digital service?', options: ['Mobile money', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'Mobile money' },
  { id: '41', question: 'What is the main function of a database?', options: ['Store data', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Store data' },
  { id: '42', question: 'Which of these is a local use of computers in business?', options: ['Record keeping', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'Record keeping' },
  { id: '43', question: 'What is the main use of a password?', options: ['Protect accounts', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Protect accounts' },
  { id: '44', question: 'Which of these is a type of website?', options: ['Blog', 'Plate', 'Cup', 'Spoon'], correctAnswer: 'Blog' },
  { id: '45', question: 'What is the main function of a router?', options: ['Connect networks', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Connect networks' },
  { id: '46', question: 'Which of these is a local use of the internet in Maiduguri?', options: ['E-learning', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'E-learning' },
  { id: '47', question: 'What is the main use of a password?', options: ['Protect accounts', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Protect accounts' },
  { id: '48', question: 'Which of these is a type of app?', options: ['WhatsApp', 'Plate', 'Cup', 'Spoon'], correctAnswer: 'WhatsApp' },
  { id: '49', question: 'What is the main function of a search engine?', options: ['Find information', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Find information' },
  { id: '50', question: 'Which of these is a local use of digital literacy?', options: ['Online learning', 'Cooking', 'Farming', 'Fishing'], correctAnswer: 'Online learning' },
];

function shuffle(array: string[]) {
  let arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function DigitalLiteracyAssessment() {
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
                <CardTitle className="flex items-center gap-2 text-lg">🏆 Digital Literacy Assessment Results</CardTitle>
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
          <h1 className="text-3xl font-extrabold text-terracotta drop-shadow mb-4">📝 Digital Literacy Assessment</h1>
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