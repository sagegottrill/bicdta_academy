import React, { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { AppProvider } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Mascot from '@/components/Mascot';

// 50 robust, locally relevant Vocational Skills questions for Maiduguri/Borno 12-year-olds
const questions = [
  { id: '1', question: 'Which tool is used for cutting wood?', options: ['Saw', 'Hammer', 'Screwdriver', 'Pliers'], correctAnswer: 'Saw' },
  { id: '2', question: 'What is the main occupation in Maiduguri?', options: ['Farming', 'Fishing', 'Mining', 'Banking'], correctAnswer: 'Farming' },
  { id: '3', question: 'Which of these is a hand tool?', options: ['Hoe', 'Tractor', 'Bus', 'Computer'], correctAnswer: 'Hoe' },
  { id: '4', question: 'What do you use to sew clothes?', options: ['Needle', 'Spade', 'Axe', 'Rake'], correctAnswer: 'Needle' },
  { id: '5', question: 'Which crop is commonly grown in Borno State?', options: ['Millet', 'Cocoa', 'Palm Oil', 'Cassava'], correctAnswer: 'Millet' },
  { id: '6', question: 'Which of these is used for measuring length?', options: ['Ruler', 'Plate', 'Cup', 'Spoon'], correctAnswer: 'Ruler' },
  { id: '7', question: 'What is the main use of a hoe?', options: ['Farming', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Farming' },
  { id: '8', question: 'Which of these is a local craft in Maiduguri?', options: ['Pottery', 'Car making', 'Ship building', 'Plane making'], correctAnswer: 'Pottery' },
  { id: '9', question: 'What is the main function of a spade?', options: ['Digging', 'Writing', 'Cooking', 'Sewing'], correctAnswer: 'Digging' },
  { id: '10', question: 'Which of these is a source of income for farmers?', options: ['Selling crops', 'Watching TV', 'Playing football', 'Reading books'], correctAnswer: 'Selling crops' },
  { id: '11', question: 'Which of these is a safety rule in the workshop?', options: ['Wear protective gear', 'Run around', 'Eat food', 'Sleep'], correctAnswer: 'Wear protective gear' },
  { id: '12', question: 'What is the main use of a needle?', options: ['Sewing', 'Digging', 'Cooking', 'Writing'], correctAnswer: 'Sewing' },
  { id: '13', question: 'Which of these is a local trade in Maiduguri?', options: ['Blacksmithing', 'Surfing', 'Skiing', 'Diving'], correctAnswer: 'Blacksmithing' },
  { id: '14', question: 'What is the main function of a basket?', options: ['Carrying things', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Carrying things' },
  { id: '15', question: 'Which of these is a source of raw materials?', options: ['Farms', 'Markets', 'Schools', 'Hospitals'], correctAnswer: 'Farms' },
  { id: '16', question: 'What is the main use of a hammer?', options: ['Driving nails', 'Cutting wood', 'Measuring', 'Cooking'], correctAnswer: 'Driving nails' },
  { id: '17', question: 'Which of these is a local food processing method?', options: ['Drying', 'Freezing', 'Canning', 'Microwaving'], correctAnswer: 'Drying' },
  { id: '18', question: 'What is the main function of a market?', options: ['Buying and selling', 'Sleeping', 'Studying', 'Farming'], correctAnswer: 'Buying and selling' },
  { id: '19', question: 'Which of these is a local building material?', options: ['Mud', 'Plastic', 'Glass', 'Steel'], correctAnswer: 'Mud' },
  { id: '20', question: 'What is the main use of a sickle?', options: ['Harvesting crops', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Harvesting crops' },
  { id: '21', question: 'Which of these is a local means of transport?', options: ['Bicycle', 'Helicopter', 'Ship', 'Plane'], correctAnswer: 'Bicycle' },
  { id: '22', question: 'What is the main function of a granary?', options: ['Storing grains', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Storing grains' },
  { id: '23', question: 'Which of these is a local source of protein?', options: ['Beans', 'Sugar', 'Salt', 'Oil'], correctAnswer: 'Beans' },
  { id: '24', question: 'What is the main use of a plough?', options: ['Tilling soil', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Tilling soil' },
  { id: '25', question: 'Which of these is a local occupation in Borno?', options: ['Farming', 'Surfing', 'Skiing', 'Diving'], correctAnswer: 'Farming' },
  { id: '26', question: 'What is the main function of a well?', options: ['Fetching water', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Fetching water' },
  { id: '27', question: 'Which of these is a local method of food preservation?', options: ['Smoking', 'Freezing', 'Canning', 'Microwaving'], correctAnswer: 'Smoking' },
  { id: '28', question: 'What is the main use of a rake?', options: ['Gathering leaves', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Gathering leaves' },
  { id: '29', question: 'Which of these is a local source of fibre?', options: ['Vegetables', 'Salt', 'Oil', 'Sugar'], correctAnswer: 'Vegetables' },
  { id: '30', question: 'What is the main function of a tailor?', options: ['Sew clothes', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Sew clothes' },
  { id: '31', question: 'Which of these is a local source of water?', options: ['Borehole', 'Gutter', 'Pond', 'Sewage'], correctAnswer: 'Borehole' },
  { id: '32', question: 'What is the main use of a wheelbarrow?', options: ['Carrying loads', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Carrying loads' },
  { id: '33', question: 'Which of these is a local method of cooking?', options: ['Firewood', 'Microwave', 'Oven', 'Electric cooker'], correctAnswer: 'Firewood' },
  { id: '34', question: 'What is the main function of a carpenter?', options: ['Make furniture', 'Cook food', 'Write books', 'Build roads'], correctAnswer: 'Make furniture' },
  { id: '35', question: 'Which of these is a local source of energy?', options: ['Firewood', 'Coal', 'Diesel', 'Kerosene'], correctAnswer: 'Firewood' },
  { id: '36', question: 'What is the main use of a chisel?', options: ['Carving wood', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Carving wood' },
  { id: '37', question: 'Which of these is a local means of communication?', options: ['Radio', 'Television', 'Internet', 'Satellite'], correctAnswer: 'Radio' },
  { id: '38', question: 'What is the main function of a blacksmith?', options: ['Make tools', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Make tools' },
  { id: '39', question: 'Which of these is a local method of storage?', options: ['Basket', 'Plastic bag', 'Glass jar', 'Steel box'], correctAnswer: 'Basket' },
  { id: '40', question: 'What is the main use of a knife?', options: ['Cutting', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Cutting' },
  { id: '41', question: 'Which of these is a local source of income?', options: ['Trading', 'Surfing', 'Skiing', 'Diving'], correctAnswer: 'Trading' },
  { id: '42', question: 'What is the main function of a farmer?', options: ['Grow crops', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Grow crops' },
  { id: '43', question: 'Which of these is a local method of irrigation?', options: ['Canal', 'Sprinkler', 'Drip', 'Flood'], correctAnswer: 'Canal' },
  { id: '44', question: 'What is the main use of a file?', options: ['Smooth surfaces', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Smooth surfaces' },
  { id: '45', question: 'Which of these is a local source of salt?', options: ['Lake Chad', 'River Niger', 'Ocean', 'Rain'], correctAnswer: 'Lake Chad' },
  { id: '46', question: 'What is the main function of a fisherman?', options: ['Catch fish', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Catch fish' },
  { id: '47', question: 'Which of these is a local method of transportation?', options: ['Canoe', 'Plane', 'Ship', 'Train'], correctAnswer: 'Canoe' },
  { id: '48', question: 'What is the main use of a ladder?', options: ['Climbing', 'Cooking', 'Writing', 'Sewing'], correctAnswer: 'Climbing' },
  { id: '49', question: 'Which of these is a local method of preservation?', options: ['Salting', 'Freezing', 'Canning', 'Microwaving'], correctAnswer: 'Salting' },
  { id: '50', question: 'What is the main function of a trader?', options: ['Buy and sell goods', 'Cook food', 'Write books', 'Build houses'], correctAnswer: 'Buy and sell goods' },
];

function shuffle(array: string[]) {
  let arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function VocationalAssessment() {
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
                <CardTitle className="flex items-center gap-2 text-lg">🏆 Vocational Skills Assessment Results</CardTitle>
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
  const [shuffledOptions, setShuffledOptions] = React.useState(() => question.options ? shuffle(question.options) : []);
  React.useEffect(() => {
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
          <h1 className="text-3xl font-extrabold text-terracotta drop-shadow mb-4">📝 Vocational Skills Assessment</h1>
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