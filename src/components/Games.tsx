import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';
import { Gamepad2, Trophy, Star, Target, Zap, Brain, BookOpen, Users } from 'lucide-react';

// --- Word Match Game ---
const wordMatchPairs = [
  { word: 'Goat', img: '🐐', desc: 'A farm animal that gives milk and eats grass.' },
  { word: 'Book', img: '📖', desc: 'You read this in school.' },
  { word: 'Mango', img: '🥭', desc: 'A sweet, yellow fruit.' },
  { word: 'Chair', img: '🪑', desc: 'You sit on this.' },
  { word: 'Sun', img: '☀️', desc: 'It shines in the sky and gives us light.' },
  { word: 'Rice', img: '🍚', desc: 'A staple food in Maiduguri.' },
  { word: 'Fish', img: '🐟', desc: 'Lives in water and can be eaten.' },
  { word: 'Car', img: '🚗', desc: 'Used for transport.' },
  { word: 'Tree', img: '🌳', desc: 'Gives shade and fruit.' },
  { word: 'Drum', img: '🥁', desc: 'A musical instrument.' },
];
function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function calculateAnswer(num1: number, operator: string, num2: number): number {
  switch (operator) {
    case '+': return num1 + num2;
    case '-': return num1 - num2;
    case '*': return num1 * num2;
    case '/': return num1 / num2;
    default: return 0;
  }
}
const WordMatch = ({ onBack }) => {
  const [left, setLeft] = useState(() => shuffle(wordMatchPairs));
  const [right, setRight] = useState(() => shuffle(wordMatchPairs));
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matches, setMatches] = useState([]);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const handleLeft = idx => {
    if (matches.some(m => m.leftIdx === idx)) return;
    setSelectedLeft(idx);
  };
  const handleRight = idx => {
    if (matches.some(m => m.rightIdx === idx)) return;
    setSelectedRight(idx);
  };
  useEffect(() => {
    if (selectedLeft !== null && selectedRight !== null) {
      if (left[selectedLeft].word === right[selectedRight].word) {
        setMatches([...matches, { leftIdx: selectedLeft, rightIdx: selectedRight }]);
        setScore(score + 1);
        if (matches.length + 1 === wordMatchPairs.length) setDone(true);
      }
      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 700);
    }
  }, [selectedLeft, selectedRight]);
  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🧩 Word Match</h2>
      <p className="mb-6 text-lg text-plant-medium">Match each English word to its correct picture or description.</p>
      <div className="flex flex-col md:flex-row justify-center gap-8">
        <div className="flex flex-col items-center">
          {left.map((item, idx) => (
            <Card
              key={item.word}
              onClick={() => handleLeft(idx)}
              className={`mb-3 px-8 py-4 text-xl font-bold cursor-pointer transition-all select-none shadow-lg border-2 ${matches.some(m => m.leftIdx === idx) ? 'bg-green-100 border-green-300 opacity-50 cursor-default' : (selectedLeft === idx ? 'bg-yellow-200 border-plant-medium' : 'bg-white border-transparent hover:bg-plant-pale')}`}
            >
              {item.word}
            </Card>
          ))}
        </div>
        <div className="flex flex-col items-center">
          {right.map((item, idx) => (
            <Card
              key={item.word}
              onClick={() => handleRight(idx)}
              className={`mb-3 px-6 py-4 text-lg font-semibold flex items-center gap-3 cursor-pointer transition-all select-none shadow-lg border-2 ${matches.some(m => m.rightIdx === idx) ? 'bg-green-100 border-green-300 opacity-50 cursor-default' : (selectedRight === idx ? 'bg-yellow-200 border-plant-medium' : 'bg-white border-transparent hover:bg-plant-pale')}`}
            >
              <span className="text-2xl">{item.img}</span>
              <span>{item.desc}</span>
            </Card>
          ))}
        </div>
      </div>
      <div className="mt-8 text-xl font-bold">Score: {score} / {wordMatchPairs.length}</div>
      {done && <div className="text-green-700 font-extrabold text-2xl mt-4 animate-bounce">🎉 Great job! You matched all the words! 🎉</div>}
      <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
    </div>
  );
};

// --- Math Quickfire Game ---
const MathQuickfire = ({ onBack }) => {
  const [num1, setNum1] = useState(Math.floor(Math.random() * 10) + 1);
  const [num2, setNum2] = useState(Math.floor(Math.random() * 10) + 1);
  const [operator, setOperator] = useState('+');
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);

  const operators = ['+', '-', '*', '/'];
  const generateProblem = () => {
    setNum1(Math.floor(Math.random() * 10) + 1);
    setNum2(Math.floor(Math.random() * 10) + 1);
    setOperator(operators[Math.floor(Math.random() * operators.length)]);
    setUserAnswer('');
    setTimeLeft(30);
    setGameOver(false);
  };

  useEffect(() => {
    generateProblem();
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (timeLeft === 0) {
      setGameOver(true);
      return;
    }

    const correctAnswer = calculateAnswer(num1, operator, num2);

    if (userAnswer === String(correctAnswer)) {
      setScore(prev => prev + 1);
      generateProblem();
    }
  }, [timeLeft, userAnswer]);

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">�� Math Quickfire</h2>
        <p className="mb-6 text-lg text-plant-medium">Your final score: {score}</p>
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🧠 Math Quickfire</h2>
      <p className="mb-6 text-lg text-plant-medium">
        {num1} {operator} {num2} = {userAnswer}
      </p>
      <p className="mb-6 text-lg text-plant-medium">Time left: {timeLeft}s</p>
      <input
        type="number"
        value={userAnswer}
        onChange={e => setUserAnswer(e.target.value)}
        className="w-full max-w-md px-4 py-2 border border-plant-medium rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-plant-light"
      />
      <Button onClick={generateProblem} className="mt-8 px-6 py-3 text-lg">Next Problem</Button>
    </div>
  );
};

// --- Memory Flip Game ---
const MemoryFlip = ({ onBack }) => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯'];
  const generateCards = () => {
    const newCards = [];
    for (let i = 0; i < 8; i++) {
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      newCards.push({ id: i * 2, front: emoji, back: '🔄', matched: false });
      newCards.push({ id: i * 2 + 1, front: emoji, back: '🔄', matched: false });
    }
    setCards(shuffle(newCards));
    setFlipped([]);
    setScore(0);
    setGameOver(false);
  };

  useEffect(() => {
    generateCards();
  }, []);

  useEffect(() => {
    if (flipped.length === 2) {
      const [card1, card2] = flipped;
      if (cards[card1].front === cards[card2].front) {
        setCards(prev => prev.map(c => (c.id === card1 || c.id === card2 ? { ...c, matched: true } : c)));
        setScore(prev => prev + 1);
        if (score + 1 === 8) setGameOver(true);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => (c.id === card1 || c.id === card2 ? { ...c, back: '🔄' } : c)));
        }, 1000);
      }
      setFlipped([]);
    }
  }, [flipped, cards, score]);

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🃏 Memory Flip</h2>
        <p className="mb-6 text-lg text-plant-medium">Your final score: {score}</p>
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🃏 Memory Flip</h2>
      <p className="mb-6 text-lg text-plant-medium">Flip cards to find matching pairs.</p>
      <div className="grid grid-cols-4 gap-4">
        {cards.map(card => (
          <Card
            key={card.id}
            onClick={() => {
              if (flipped.length < 2 && !card.matched) {
                setFlipped(prev => [...prev, card.id]);
              }
            }}
            className={`w-24 h-24 flex items-center justify-center text-4xl font-bold cursor-pointer transition-all select-none shadow-lg border-2 rounded-lg ${
              flipped.includes(card.id) || card.matched ? 'bg-green-100 border-green-300 opacity-50 cursor-default' : 'bg-white border-transparent hover:bg-plant-pale'
            }`}
          >
            {card.back}
          </Card>
        ))}
      </div>
      <p className="mt-6 text-lg text-plant-medium">Score: {score}</p>
      <Button onClick={generateCards} className="mt-8 px-6 py-3 text-lg">New Game</Button>
    </div>
  );
};

// --- Spelling Bee Game ---
const SpellingBee = ({ onBack }) => {
  const [word, setWord] = useState('');
  const [letters, setLetters] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const generateWord = () => {
    const vowels = ['A', 'E', 'I', 'O', 'U'];
    const consonants = ['B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z'];
    const wordLength = Math.floor(Math.random() * 5) + 5; // 5-9 letters
    let newWord = '';
    for (let i = 0; i < wordLength; i++) {
      if (i === 0) {
        newWord += vowels[Math.floor(Math.random() * vowels.length)];
      } else {
        newWord += consonants[Math.floor(Math.random() * consonants.length)];
      }
    }
    setWord(newWord);
    setLetters(shuffle([...newWord.toUpperCase(), ...Array.from({ length: 7 - wordLength }, () => '🐝')]));
    setScore(0);
    setGameOver(false);
  };

  useEffect(() => {
    generateWord();
  }, []);

  useEffect(() => {
    if (gameOver) {
      return;
    }

    const currentWord = word.toUpperCase();
    const userInput = word.toUpperCase();

    if (userInput === currentWord) {
      setScore(prev => prev + 1);
      generateWord();
    }
  }, [word, gameOver]);

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🐝 Spelling Bee</h2>
        <p className="mb-6 text-lg text-plant-medium">Your final score: {score}</p>
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🐝 Spelling Bee</h2>
      <p className="mb-6 text-lg text-plant-medium">Spell the word to win points!</p>
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {letters.map((letter, index) => (
          <span key={index} className="text-4xl font-bold">
            {letter}
          </span>
        ))}
      </div>
      <input
        type="text"
        value={word}
        onChange={e => setWord(e.target.value)}
        className="w-full max-w-md px-4 py-2 border border-plant-medium rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-plant-light"
      />
      <Button onClick={generateWord} className="mt-8 px-6 py-3 text-lg">New Word</Button>
    </div>
  );
};

// --- Sentence Builder Game ---
const SentenceBuilder = ({ onBack }) => {
  const [sentence, setSentence] = useState('');
  const [parts, setParts] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const nouns = ['cat', 'dog', 'bird', 'fish', 'tree', 'flower', 'book', 'pen', 'apple', 'orange'];
  const verbs = ['jumps', 'runs', 'flies', 'swims', 'eats', 'sleeps', 'plays', 'writes', 'reads', 'dances'];
  const adjectives = ['happy', 'sad', 'fast', 'slow', 'big', 'small', 'red', 'blue', 'green', 'yellow'];
  const adverbs = ['quickly', 'slowly', 'happily', 'sadly', 'loudly', 'silently', 'gently', 'angrily', 'excitedly', 'calmly'];

  const generateSentence = () => {
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    const verb = verbs[Math.floor(Math.random() * verbs.length)];
    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const adverb = adverbs[Math.floor(Math.random() * adverbs.length)];

    const sentenceParts = [noun, verb, adjective, adverb];
    setParts(shuffle(sentenceParts));
    setSentence('');
    setScore(0);
    setGameOver(false);
  };

  useEffect(() => {
    generateSentence();
  }, []);

  useEffect(() => {
    if (gameOver) {
      return;
    }

    const currentSentence = parts.join(' ');
    const userInput = sentence.toLowerCase();

    if (userInput === currentSentence) {
      setScore(prev => prev + 1);
      generateSentence();
    }
  }, [sentence, gameOver]);

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">✏️ Sentence Builder</h2>
        <p className="mb-6 text-lg text-plant-medium">Your final score: {score}</p>
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">✏️ Sentence Builder</h2>
      <p className="mb-6 text-lg text-plant-medium">Build the correct sentence by arranging the parts.</p>
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {parts.map((part, index) => (
          <span key={index} className="text-2xl font-bold">
            {part}
          </span>
        ))}
      </div>
      <input
        type="text"
        value={sentence}
        onChange={e => setSentence(e.target.value)}
        className="w-full max-w-md px-4 py-2 border border-plant-medium rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-plant-light"
      />
      <Button onClick={generateSentence} className="mt-8 px-6 py-3 text-lg">New Sentence</Button>
    </div>
  );
};

// --- Tic-Tac-Toe Game ---
const TicTacToe = ({ onBack }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  const checkWinner = () => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (const line of lines) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;
    const newBoard = board.slice();
    newBoard[index] = currentPlayer;
    setBoard(newBoard);
    const newWinner = checkWinner();
    if (newWinner) {
      setWinner(newWinner);
      setGameOver(true);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
    setGameOver(false);
  };

  useEffect(() => {
    resetGame();
  }, []);

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🎲 Tic-Tac-Toe</h2>
        <p className="mb-6 text-lg text-plant-medium">Winner: {winner}</p>
        <Button onClick={resetGame} className="mt-8 px-6 py-3 text-lg">New Game</Button>
        <Button onClick={onBack} className="mt-4 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🎲 Tic-Tac-Toe</h2>
      <p className="mb-6 text-lg text-plant-medium">Player {currentPlayer}'s turn</p>
      <div className="grid grid-cols-3 gap-4">
        {board.map((cell, index) => (
          <Card
            key={index}
            onClick={() => handleClick(index)}
            className="w-24 h-24 flex items-center justify-center text-4xl font-bold cursor-pointer transition-all select-none shadow-lg border-2 rounded-lg bg-white border-transparent hover:bg-plant-pale"
          >
            {cell}
          </Card>
        ))}
      </div>
      <Button onClick={resetGame} className="mt-8 px-6 py-3 text-lg">New Game</Button>
      <Button onClick={onBack} className="mt-4 px-6 py-3 text-lg">Back to Games Hub</Button>
    </div>
  );
};

// --- Rock-Paper-Scissors Game ---
const RockPaperScissors = ({ onBack }) => {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState({ user: 0, computer: 0 });
  const [gameOver, setGameOver] = useState(false);

  const choices = ['✊', '🖐️', '✌️'];
  const generateComputerChoice = () => {
    return choices[Math.floor(Math.random() * choices.length)];
  };

  const determineWinner = (user, computer) => {
    if (user === computer) return 'It\'s a tie!';
    if ((user === '✊' && computer === '✌️') || (user === '🖐️' && computer === '✊') || (user === '✌️' && computer === '🖐️')) {
      return 'You win!';
    } else {
      return 'You lose!';
    }
  };

  const handlePlay = () => {
    setUserChoice(null);
    setComputerChoice(generateComputerChoice());
    setResult(null);
  };

  useEffect(() => {
    handlePlay();
  }, []);

  useEffect(() => {
    if (gameOver) {
      return;
    }

    if (userChoice && computerChoice) {
      const newResult = determineWinner(userChoice, computerChoice);
      setResult(newResult);
      if (newResult === 'You win!') {
        setScore(prev => ({ ...prev, user: prev.user + 1 }));
      } else if (newResult === 'You lose!') {
        setScore(prev => ({ ...prev, computer: prev.computer + 1 }));
      }
      handlePlay();
    }
  }, [userChoice, computerChoice, gameOver]);

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">✊🖐️✌️ Rock-Paper-Scissors</h2>
        <p className="mb-6 text-lg text-plant-medium">Final Score: You {score.user} - {score.computer} Computer</p>
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">✊🖐️✌️ Rock-Paper-Scissors</h2>
      <p className="mb-6 text-lg text-plant-medium">Choose your weapon!</p>
      <div className="flex flex-wrap justify-center gap-4 mb-4">
        {choices.map(choice => (
          <Card
            key={choice}
            onClick={() => setUserChoice(choice)}
            className="w-24 h-24 flex items-center justify-center text-4xl font-bold cursor-pointer transition-all select-none shadow-lg border-2 rounded-lg bg-white border-transparent hover:bg-plant-pale"
          >
            {choice}
          </Card>
        ))}
      </div>
      <p className="mt-6 text-lg text-plant-medium">Your Choice: {userChoice}</p>
      <p className="mt-6 text-lg text-plant-medium">Computer Choice: {computerChoice}</p>
      <p className="mt-6 text-lg text-plant-medium">Result: {result}</p>
      <Button onClick={handlePlay} className="mt-8 px-6 py-3 text-lg">Play Again</Button>
      <Button onClick={onBack} className="mt-4 px-6 py-3 text-lg">Back to Games Hub</Button>
    </div>
  );
};

// --- Emoji Quiz Game ---
const EmojiQuiz = ({ onBack }) => {
  const [currentEmoji, setCurrentEmoji] = useState('');
  const [userGuess, setUserGuess] = useState('');
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🐴', '🦄', '🐝', '🦋', '🐛', '🦟', '🦗', '🕷️', '🦂', '🐜'];
  const generateEmoji = () => {
    setCurrentEmoji(emojis[Math.floor(Math.random() * emojis.length)]);
    setUserGuess('');
    setGameOver(false);
  };

  useEffect(() => {
    generateEmoji();
  }, []);

  useEffect(() => {
    if (gameOver) {
      return;
    }

    if (userGuess.toLowerCase() === currentEmoji.toLowerCase()) {
      setScore(prev => prev + 1);
      generateEmoji();
    }
  }, [userGuess, gameOver]);

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🧩 Emoji Quiz</h2>
        <p className="mb-6 text-lg text-plant-medium">Your final score: {score}</p>
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🧩 Emoji Quiz</h2>
      <p className="mb-6 text-lg text-plant-medium">Guess the emoji!</p>
      <div className="w-full max-w-md mx-auto mb-4">
        <Card className="w-full h-40 flex items-center justify-center text-6xl font-bold border-4 border-transparent rounded-lg bg-plant-pale">
          {currentEmoji}
        </Card>
      </div>
      <input
        type="text"
        value={userGuess}
        onChange={e => setUserGuess(e.target.value)}
        className="w-full max-w-md px-4 py-2 border border-plant-medium rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-plant-light"
      />
      <Button onClick={generateEmoji} className="mt-8 px-6 py-3 text-lg">New Emoji</Button>
      <Button onClick={onBack} className="mt-4 px-6 py-3 text-lg">Back to Games Hub</Button>
    </div>
  );
};

// --- Local Trivia Game ---
const TriviaGame = ({ onBack }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const triviaData = [
    {
      question: 'What is the capital of Nigeria?',
      options: ['Abuja', 'Lagos', 'Kano', 'Enugu'],
      correct: 'Abuja',
    },
    {
      question: 'What is the largest planet in our solar system?',
      options: ['Earth', 'Mars', 'Jupiter', 'Saturn'],
      correct: 'Jupiter',
    },
    {
      question: 'What is the main ingredient in guacamole?',
      options: ['Avocado', 'Tomato', 'Onion', 'Cucumber'],
      correct: 'Avocado',
    },
    {
      question: 'What is the currency of Japan?',
      options: ['Yen', 'Dollar', 'Euro', 'Pound'],
      correct: 'Yen',
    },
    {
      question: 'What is the tallest mountain in the world?',
      options: ['Mount Everest', 'K2', 'Kilimanjaro', 'Denali'],
      correct: 'Mount Everest',
    },
  ];

  const generateQuestion = () => {
    const newQuestions = triviaData.map(q => ({ ...q, options: shuffle([q.correct, ...q.options.filter(o => o !== q.correct)]) }));
    setQuestions(newQuestions);
    setCurrentQuestion(0);
    setUserAnswer('');
    setScore(0);
    setGameOver(false);
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  useEffect(() => {
    if (gameOver) {
      return;
    }

    if (currentQuestion < questions.length) {
      const currentQ = questions[currentQuestion];
      if (userAnswer.toLowerCase() === currentQ.correct.toLowerCase()) {
        setScore(prev => prev + 1);
      }
      setCurrentQuestion(prev => prev + 1);
      setUserAnswer('');
    } else {
      setGameOver(true);
    }
  }, [userAnswer, currentQuestion, questions, gameOver]);

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🧠 Local Trivia</h2>
        <p className="mb-6 text-lg text-plant-medium">Your final score: {score} / {questions.length}</p>
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-2 flex items-center justify-center gap-2">🧠 Local Trivia</h2>
      <p className="mb-6 text-lg text-plant-medium">Question {currentQuestion + 1}: {questions[currentQuestion]?.question}</p>
      <div className="flex flex-wrap justify-center gap-4 mb-4">
        {questions[currentQuestion]?.options.map((option, index) => (
          <Card
            key={index}
            onClick={() => setUserAnswer(option)}
            className="w-full max-w-md px-6 py-3 text-lg font-semibold cursor-pointer transition-all select-none shadow-lg border-2 rounded-lg bg-white border-transparent hover:bg-plant-pale"
          >
            {option}
          </Card>
        ))}
      </div>
      <Button onClick={generateQuestion} className="mt-8 px-6 py-3 text-lg">Next Question</Button>
      <Button onClick={onBack} className="mt-4 px-6 py-3 text-lg">Back to Games Hub</Button>
    </div>
  );
};

// --- PREMIUM TYPING GAMES ---

// Typing Speed Racer Game
const TypingSpeedRacer = ({ onBack }) => {
  const { updateGameProgress } = useAppContext();
  const [currentWord, setCurrentWord] = useState('');
  const [userInput, setUserInput] = useState('');
  const [words, setWords] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [errors, setErrors] = useState(0);
  const [totalTyped, setTotalTyped] = useState(0);

  const wordList = [
    'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'I', 'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at',
    'this', 'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she', 'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what',
    'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me', 'when', 'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take'
  ];

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameStarted, gameOver]);

  useEffect(() => {
    if (gameStarted && startTime) {
      const elapsed = (Date.now() - startTime) / 1000 / 60; // minutes
      const currentWpm = Math.round((totalTyped / 5) / elapsed);
      setWpm(currentWpm);
    }
  }, [totalTyped, startTime, gameStarted]);

  const startGame = () => {
    setGameStarted(true);
    setStartTime(Date.now());
    setWords(shuffle(wordList).slice(0, 50));
    setCurrentWord(wordList[0]);
  };

  const handleInputChange = (e) => {
    if (!gameStarted) return;
    
    const value = e.target.value;
    setUserInput(value);
    setTotalTyped(prev => prev + 1);

    if (value.endsWith(' ')) {
      const typedWord = value.trim();
      if (typedWord === currentWord) {
        setScore(prev => prev + 1);
      } else {
        setErrors(prev => prev + 1);
      }
      
      setCurrentIndex(prev => prev + 1);
      setCurrentWord(words[currentIndex + 1]);
      setUserInput('');
      
      if (currentIndex + 1 >= words.length) {
        setGameOver(true);
      }
    }
  };

  const calculateAccuracy = () => {
    if (totalTyped === 0) return 100;
    return Math.round(((totalTyped - errors) / totalTyped) * 100);
  };

  if (!gameStarted) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🏁 Typing Speed Racer</h2>
        <p className="mb-8 text-xl text-plant-medium">Race against time! Type as many words as you can in 60 seconds.</p>
        
        <div className="max-w-md mx-auto bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">⚡</div>
          <h3 className="text-2xl font-bold mb-4">Ready to Race?</h3>
          <p className="mb-6 text-blue-100">Test your typing speed and accuracy!</p>
          <Button 
            onClick={startGame}
            className="bg-white text-blue-600 hover:bg-blue-50 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg"
          >
            🚀 Start Race
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  if (gameOver) {
    const finalAccuracy = calculateAccuracy();
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🏁 Race Complete!</h2>
        
        <div className="max-w-lg mx-auto bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-6">Your Results</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{wpm}</div>
              <div className="text-sm">WPM</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{finalAccuracy}%</div>
              <div className="text-sm">Accuracy</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{score}</div>
              <div className="text-sm">Words</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{errors}</div>
              <div className="text-sm">Errors</div>
            </div>
          </div>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-green-600 hover:bg-green-50 font-bold text-lg px-8 py-3 rounded-2xl shadow-lg"
          >
            🔄 Play Again
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-4 flex items-center justify-center gap-2">🏁 Typing Speed Racer</h2>
      
      {/* Stats Bar */}
      <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
        <div className="bg-blue-100 px-4 py-2 rounded-xl">
          ⏱️ {timeLeft}s
        </div>
        <div className="bg-green-100 px-4 py-2 rounded-xl">
          ⚡ {wpm} WPM
        </div>
        <div className="bg-purple-100 px-4 py-2 rounded-xl">
          🎯 {calculateAccuracy()}%
        </div>
        <div className="bg-orange-100 px-4 py-2 rounded-xl">
          📝 {score} words
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
        <div 
          className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300"
          style={{ width: `${(timeLeft / 60) * 100}%` }}
        ></div>
      </div>

      {/* Typing Area */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-blue-200">
          <div className="text-2xl font-mono mb-6 text-gray-600">
            {words.slice(currentIndex, currentIndex + 10).map((word, idx) => (
              <span 
                key={idx} 
                className={`mr-2 ${idx === 0 ? 'bg-yellow-200 px-2 py-1 rounded' : ''}`}
              >
                {word}
              </span>
            ))}
          </div>
          
          <input
            type="text"
            value={userInput}
            onChange={handleInputChange}
            className="w-full text-2xl font-mono p-4 border-2 border-blue-300 rounded-xl focus:border-blue-500 focus:outline-none"
            placeholder="Start typing..."
            autoFocus
          />
        </div>
      </div>
    </div>
  );
};

// Word Fall Game (like Fruit Fall)
const WordFall = ({ onBack }) => {
  const [words, setWords] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [level, setLevel] = useState(1);
  const [gameStarted, setGameStarted] = useState(false);

  const wordList = [
    'cat', 'dog', 'run', 'jump', 'play', 'read', 'write', 'sing', 'dance', 'laugh',
    'happy', 'sad', 'big', 'small', 'fast', 'slow', 'hot', 'cold', 'new', 'old',
    'good', 'bad', 'up', 'down', 'in', 'out', 'on', 'off', 'yes', 'no',
    'red', 'blue', 'green', 'yellow', 'black', 'white', 'pink', 'purple', 'orange', 'brown'
  ];

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const interval = setInterval(() => {
        setWords(prev => {
          const newWords = prev.map(word => ({
            ...word,
            y: word.y + 2
          })).filter(word => word.y < 400);

          if (Math.random() < 0.1) {
            newWords.push({
              id: Date.now(),
              text: wordList[Math.floor(Math.random() * wordList.length)],
              x: Math.random() * 600,
              y: 0
            });
          }

          return newWords;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [gameStarted, gameOver]);

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const checkCollision = setInterval(() => {
        setWords(prev => {
          const newWords = prev.filter(word => word.y < 400);
          
          // Check for words that hit the bottom
          prev.forEach(word => {
            if (word.y >= 380) {
              setLives(prev => {
                if (prev <= 1) {
                  setGameOver(true);
                  return 0;
                }
                return prev - 1;
              });
            }
          });
          
          return newWords;
        });
      }, 100);

      return () => clearInterval(checkCollision);
    }
  }, [gameStarted, gameOver]);

  const startGame = () => {
    setGameStarted(true);
    setWords([]);
    setScore(0);
    setLives(3);
    setLevel(1);
    setGameOver(false);
  };

  const handleInputChange = (e) => {
    if (!gameStarted || gameOver) return;
    
    const value = e.target.value;
    setUserInput(value);

    // Check if typed word matches any falling word
    setWords(prev => {
      const matchingWord = prev.find(word => word.text === value);
      if (matchingWord) {
        setScore(prev => prev + 10);
        setUserInput('');
        return prev.filter(word => word.id !== matchingWord.id);
      }
      return prev;
    });
  };

  if (!gameStarted) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🍎 Word Fall</h2>
        <p className="mb-8 text-xl text-plant-medium">Type the falling words before they hit the ground!</p>
        
        <div className="max-w-md mx-auto bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🍎</div>
          <h3 className="text-2xl font-bold mb-4">Catch the Words!</h3>
          <p className="mb-6 text-orange-100">Type words quickly to score points!</p>
          <Button 
            onClick={startGame}
            className="bg-white text-orange-600 hover:bg-orange-50 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg"
          >
            🚀 Start Game
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🍎 Game Over!</h2>
        
        <div className="max-w-lg mx-auto bg-gradient-to-r from-red-500 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">💥</div>
          <h3 className="text-2xl font-bold mb-6">Final Score</h3>
          
          <div className="text-4xl font-bold mb-6">{score}</div>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-red-600 hover:bg-red-50 font-bold text-lg px-8 py-3 rounded-2xl shadow-lg"
          >
            🔄 Play Again
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-4 flex items-center justify-center gap-2">🍎 Word Fall</h2>
      
      {/* Stats Bar */}
      <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
        <div className="bg-green-100 px-4 py-2 rounded-xl">
          🏆 {score}
        </div>
        <div className="bg-red-100 px-4 py-2 rounded-xl">
          ❤️ {lives}
        </div>
        <div className="bg-blue-100 px-4 py-2 rounded-xl">
          📊 Level {level}
        </div>
      </div>

      {/* Game Area */}
      <div className="relative w-full max-w-4xl mx-auto h-96 bg-gradient-to-b from-blue-100 to-blue-200 rounded-3xl border-4 border-blue-300 overflow-hidden">
        {/* Falling Words */}
        {words.map(word => (
          <div
            key={word.id}
            className="absolute bg-white px-4 py-2 rounded-xl shadow-lg border-2 border-blue-300 font-bold text-lg"
            style={{
              left: `${word.x}px`,
              top: `${word.y}px`,
              transform: 'translateX(-50%)'
            }}
          >
            {word.text}
          </div>
        ))}
        
        {/* Ground Line */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-500"></div>
      </div>

      {/* Input Area */}
      <div className="mt-6">
        <input
          type="text"
          value={userInput}
          onChange={handleInputChange}
          className="w-full max-w-md text-xl font-mono p-4 border-2 border-orange-300 rounded-xl focus:border-orange-500 focus:outline-none"
          placeholder="Type the falling words..."
          autoFocus
        />
      </div>
    </div>
  );
};

// Keyboard Sprint Game
const KeyboardSprint = ({ onBack }) => {
  const [currentLetter, setCurrentLetter] = useState('');
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [streak, setStreak] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [totalTyped, setTotalTyped] = useState(0);
  const [errors, setErrors] = useState(0);

  const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameStarted, gameOver]);

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const letterTimer = setInterval(() => {
        setCurrentLetter(letters[Math.floor(Math.random() * letters.length)]);
      }, 2000);
      return () => clearInterval(letterTimer);
    }
  }, [gameStarted, gameOver]);

  const startGame = () => {
    setGameStarted(true);
    setCurrentLetter(letters[Math.floor(Math.random() * letters.length)]);
    setScore(0);
    setTimeLeft(30);
    setStreak(0);
    setAccuracy(100);
    setTotalTyped(0);
    setErrors(0);
    setGameOver(false);
  };

  const handleInputChange = (e) => {
    if (!gameStarted || gameOver) return;
    
    const value = e.target.value.toLowerCase();
    setUserInput(value);
    setTotalTyped(prev => prev + 1);

    if (value === currentLetter) {
      setScore(prev => prev + 10 + streak);
      setStreak(prev => prev + 1);
      setCurrentLetter(letters[Math.floor(Math.random() * letters.length)]);
      setUserInput('');
    } else if (value.length > 0) {
      setStreak(0);
      setErrors(prev => prev + 1);
    }
  };

  const calculateAccuracy = () => {
    if (totalTyped === 0) return 100;
    return Math.round(((totalTyped - errors) / totalTyped) * 100);
  };

  if (!gameStarted) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🏃 Keyboard Sprint</h2>
        <p className="mb-8 text-xl text-plant-medium">Type letters as fast as you can! Build streaks for bonus points.</p>
        
        <div className="max-w-md mx-auto bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🏃</div>
          <h3 className="text-2xl font-bold mb-4">Ready to Sprint?</h3>
          <p className="mb-6 text-green-100">Type letters quickly and accurately!</p>
          <Button 
            onClick={startGame}
            className="bg-white text-green-600 hover:bg-green-50 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg"
          >
            🚀 Start Sprint
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  if (gameOver) {
    const finalAccuracy = calculateAccuracy();
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🏃 Sprint Complete!</h2>
        
        <div className="max-w-lg mx-auto bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-6">Your Results</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{score}</div>
              <div className="text-sm">Score</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{finalAccuracy}%</div>
              <div className="text-sm">Accuracy</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{totalTyped}</div>
              <div className="text-sm">Typed</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{errors}</div>
              <div className="text-sm">Errors</div>
            </div>
          </div>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-green-600 hover:bg-green-50 font-bold text-lg px-8 py-3 rounded-2xl shadow-lg"
          >
            🔄 Play Again
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-4 flex items-center justify-center gap-2">🏃 Keyboard Sprint</h2>
      
      {/* Stats Bar */}
      <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
        <div className="bg-green-100 px-4 py-2 rounded-xl">
          ⏱️ {timeLeft}s
        </div>
        <div className="bg-blue-100 px-4 py-2 rounded-xl">
          🏆 {score}
        </div>
        <div className="bg-purple-100 px-4 py-2 rounded-xl">
          🔥 {streak}
        </div>
        <div className="bg-orange-100 px-4 py-2 rounded-xl">
          🎯 {calculateAccuracy()}%
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
        <div 
          className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full transition-all duration-300"
          style={{ width: `${(timeLeft / 30) * 100}%` }}
        ></div>
      </div>

      {/* Letter Display */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl p-12 shadow-2xl border-4 border-green-300 mb-8">
          <div className="text-8xl font-bold text-green-600 mb-4">{currentLetter.toUpperCase()}</div>
          <div className="text-xl text-gray-600">Type this letter!</div>
        </div>
        
        <input
          type="text"
          value={userInput}
          onChange={handleInputChange}
          className="w-full text-3xl font-mono p-6 border-4 border-green-300 rounded-2xl focus:border-green-500 focus:outline-none text-center"
          placeholder="Type here..."
          autoFocus
          maxLength={1}
        />
      </div>
    </div>
  );
};

// --- NEW PREMIUM TYPING GAMES ---

// Typing Rhythm Game
const TypingRhythm = ({ onBack }) => {
  const [currentWord, setCurrentWord] = useState('');
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [combo, setCombo] = useState(0);
  const [level, setLevel] = useState(1);
  const [wordsCompleted, setWordsCompleted] = useState(0);

  const wordList = [
    'beat', 'rhythm', 'music', 'dance', 'song', 'melody', 'harmony', 'tempo', 'pulse', 'groove',
    'swing', 'jazz', 'blues', 'rock', 'pop', 'folk', 'classical', 'electronic', 'hiphop', 'reggae',
    'samba', 'tango', 'waltz', 'cha', 'rumba', 'mambo', 'salsa', 'merengue', 'bossa', 'nova'
  ];

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameStarted, gameOver]);

  const startGame = () => {
    setGameStarted(true);
    setCurrentWord(wordList[Math.floor(Math.random() * wordList.length)]);
    setScore(0);
    setTimeLeft(45);
    setCombo(0);
    setLevel(1);
    setWordsCompleted(0);
    setGameOver(false);
  };

  const handleInputChange = (e) => {
    if (!gameStarted || gameOver) return;
    
    const value = e.target.value;
    setUserInput(value);

    if (value === currentWord) {
      const comboBonus = Math.floor(combo / 5) * 5;
      const levelBonus = level * 2;
      const timeBonus = Math.floor(timeLeft / 10);
      
      setScore(prev => prev + 10 + comboBonus + levelBonus + timeBonus);
      setCombo(prev => prev + 1);
      setWordsCompleted(prev => prev + 1);
      
      if (wordsCompleted + 1 >= level * 5) {
        setLevel(prev => prev + 1);
      }
      
      setCurrentWord(wordList[Math.floor(Math.random() * wordList.length)]);
      setUserInput('');
    } else if (value.length > currentWord.length) {
      setCombo(0);
    }
  };

  if (!gameStarted) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🎵 Typing Rhythm</h2>
        <p className="mb-8 text-xl text-plant-medium">Find your typing rhythm! Build combos and level up for bonus points.</p>
        
        <div className="max-w-md mx-auto bg-gradient-to-r from-purple-500 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🎵</div>
          <h3 className="text-2xl font-bold mb-4">Feel the Beat!</h3>
          <p className="mb-6 text-purple-100">Type to the rhythm and build combos!</p>
          <Button 
            onClick={startGame}
            className="bg-white text-purple-600 hover:bg-purple-50 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg"
          >
            🎵 Start Rhythm
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🎵 Rhythm Complete!</h2>
        
        <div className="max-w-lg mx-auto bg-gradient-to-r from-purple-500 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-6">Your Results</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{score}</div>
              <div className="text-sm">Score</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{level}</div>
              <div className="text-sm">Level</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{wordsCompleted}</div>
              <div className="text-sm">Words</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{combo}</div>
              <div className="text-sm">Combo</div>
            </div>
          </div>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-purple-600 hover:bg-purple-50 font-bold text-lg px-8 py-3 rounded-2xl shadow-lg"
          >
            🔄 Play Again
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-4 flex items-center justify-center gap-2">🎵 Typing Rhythm</h2>
      
      {/* Stats Bar */}
      <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
        <div className="bg-purple-100 px-4 py-2 rounded-xl">
          ⏱️ {timeLeft}s
        </div>
        <div className="bg-pink-100 px-4 py-2 rounded-xl">
          🏆 {score}
        </div>
        <div className="bg-blue-100 px-4 py-2 rounded-xl">
          🔥 {combo}
        </div>
        <div className="bg-green-100 px-4 py-2 rounded-xl">
          📊 Level {level}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
        <div 
          className="bg-gradient-to-r from-purple-500 to-pink-600 h-3 rounded-full transition-all duration-300"
          style={{ width: `${(timeLeft / 45) * 100}%` }}
        ></div>
      </div>

      {/* Word Display */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl p-12 shadow-2xl border-4 border-purple-300 mb-8">
          <div className="text-6xl font-bold text-purple-600 mb-4">{currentWord}</div>
          <div className="text-xl text-gray-600">Type this word!</div>
        </div>
        
        <input
          type="text"
          value={userInput}
          onChange={handleInputChange}
          className="w-full text-2xl font-mono p-6 border-4 border-purple-300 rounded-2xl focus:border-purple-500 focus:outline-none text-center"
          placeholder="Type here..."
          autoFocus
        />
      </div>
    </div>
  );
};

// Typing Ninja Game
const TypingNinja = ({ onBack }) => {
  const [targets, setTargets] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [level, setLevel] = useState(1);
  const [targetsHit, setTargetsHit] = useState(0);

  const wordList = [
    'ninja', 'sword', 'stealth', 'shadow', 'warrior', 'battle', 'victory', 'honor', 'skill', 'power',
    'attack', 'defend', 'master', 'sensei', 'dojo', 'training', 'focus', 'strength', 'speed', 'agility',
    'technique', 'strategy', 'discipline', 'courage', 'wisdom', 'patience', 'balance', 'harmony', 'zen', 'bushido'
  ];

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const interval = setInterval(() => {
        setTargets(prev => {
          const newTargets = prev.map(target => ({
            ...target,
            y: target.y + 3
          })).filter(target => target.y < 400);

          if (Math.random() < 0.15) {
            newTargets.push({
              id: Date.now(),
              word: wordList[Math.floor(Math.random() * wordList.length)],
              x: Math.random() * 600,
              y: 0,
              speed: Math.random() * 2 + 1
            });
          }

          return newTargets;
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [gameStarted, gameOver]);

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const checkCollision = setInterval(() => {
        setTargets(prev => {
          const newTargets = prev.filter(target => target.y < 400);
          
          prev.forEach(target => {
            if (target.y >= 380) {
              setLives(prev => {
                if (prev <= 1) {
                  setGameOver(true);
                  return 0;
                }
                return prev - 1;
              });
            }
          });
          
          return newTargets;
        });
      }, 100);

      return () => clearInterval(checkCollision);
    }
  }, [gameStarted, gameOver]);

  const startGame = () => {
    setGameStarted(true);
    setTargets([]);
    setScore(0);
    setLives(3);
    setLevel(1);
    setTargetsHit(0);
    setGameOver(false);
  };

  const handleInputChange = (e) => {
    if (!gameStarted || gameOver) return;
    
    const value = e.target.value;
    setUserInput(value);

    setTargets(prev => {
      const matchingTarget = prev.find(target => target.word === value);
      if (matchingTarget) {
        const distanceBonus = Math.floor((400 - matchingTarget.y) / 10);
        setScore(prev => prev + 10 + distanceBonus);
        setTargetsHit(prev => prev + 1);
        setUserInput('');
        
        if (targetsHit + 1 >= level * 10) {
          setLevel(prev => prev + 1);
        }
        
        return prev.filter(target => target.id !== matchingTarget.id);
      }
      return prev;
    });
  };

  if (!gameStarted) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🥷 Typing Ninja</h2>
        <p className="mb-8 text-xl text-plant-medium">Type the falling words before they reach the ground! Be a typing ninja!</p>
        
        <div className="max-w-md mx-auto bg-gradient-to-r from-gray-700 to-black rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🥷</div>
          <h3 className="text-2xl font-bold mb-4">Ninja Training!</h3>
          <p className="mb-6 text-gray-300">Type words quickly to defeat them!</p>
          <Button 
            onClick={startGame}
            className="bg-white text-gray-800 hover:bg-gray-100 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg"
          >
            ⚔️ Start Training
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🥷 Training Complete!</h2>
        
        <div className="max-w-lg mx-auto bg-gradient-to-r from-gray-700 to-black rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🏆</div>
          <h3 className="text-2xl font-bold mb-6">Your Results</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{score}</div>
              <div className="text-sm">Score</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{level}</div>
              <div className="text-sm">Level</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{targetsHit}</div>
              <div className="text-sm">Targets Hit</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{lives}</div>
              <div className="text-sm">Lives Left</div>
            </div>
          </div>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-gray-800 hover:bg-gray-100 font-bold text-lg px-8 py-3 rounded-2xl shadow-lg"
          >
            🔄 Train Again
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-4 flex items-center justify-center gap-2">🥷 Typing Ninja</h2>
      
      {/* Stats Bar */}
      <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
        <div className="bg-gray-100 px-4 py-2 rounded-xl">
          🏆 {score}
        </div>
        <div className="bg-red-100 px-4 py-2 rounded-xl">
          ❤️ {lives}
        </div>
        <div className="bg-blue-100 px-4 py-2 rounded-xl">
          📊 Level {level}
        </div>
        <div className="bg-green-100 px-4 py-2 rounded-xl">
          🎯 {targetsHit}
        </div>
      </div>

      {/* Game Area */}
      <div className="relative w-full max-w-4xl mx-auto h-96 bg-gradient-to-b from-gray-100 to-gray-200 rounded-3xl border-4 border-gray-300 overflow-hidden">
        {/* Falling Targets */}
        {targets.map(target => (
          <div
            key={target.id}
            className="absolute bg-white px-4 py-2 rounded-xl shadow-lg border-2 border-gray-400 font-bold text-lg"
            style={{
              left: `${target.x}px`,
              top: `${target.y}px`,
              transform: 'translateX(-50%)'
            }}
          >
            {target.word}
          </div>
        ))}
        
        {/* Ground Line */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-red-500"></div>
      </div>

      {/* Input Area */}
      <div className="mt-6">
        <input
          type="text"
          value={userInput}
          onChange={handleInputChange}
          className="w-full max-w-md text-xl font-mono p-4 border-2 border-gray-400 rounded-xl focus:border-gray-600 focus:outline-none"
          placeholder="Type the falling words..."
          autoFocus
        />
      </div>
    </div>
  );
};

// Typing Marathon Game
const TypingMarathon = ({ onBack }) => {
  const [currentSentence, setCurrentSentence] = useState('');
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [sentencesCompleted, setSentencesCompleted] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [startTime, setStartTime] = useState(null);
  const [totalTyped, setTotalTyped] = useState(0);

  const sentenceList = [
    'The quick brown fox jumps over the lazy dog.',
    'All work and no play makes Jack a dull boy.',
    'A journey of a thousand miles begins with a single step.',
    'Practice makes perfect when it comes to typing skills.',
    'The early bird catches the worm in the morning.',
    'Actions speak louder than words in real life.',
    'Every cloud has a silver lining somewhere.',
    'Honesty is the best policy for success.',
    'Knowledge is power in the modern world.',
    'Time flies when you are having fun.',
    'Where there is a will, there is a way.',
    'You can lead a horse to water, but you cannot make it drink.',
    'The pen is mightier than the sword in writing.',
    'A picture is worth a thousand words.',
    'Better late than never, as they always say.',
    'Don\'t judge a book by its cover alone.',
    'Easy come, easy go with money matters.',
    'Fortune favors the brave in difficult times.',
    'Good things come to those who wait patiently.',
    'Home is where the heart truly belongs.'
  ];

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameStarted, gameOver]);

  useEffect(() => {
    if (gameStarted && startTime) {
      const elapsed = (Date.now() - startTime) / 1000 / 60; // minutes
      const currentWpm = Math.round((totalTyped / 5) / elapsed);
      setWpm(currentWpm);
    }
  }, [totalTyped, startTime, gameStarted]);

  const startGame = () => {
    setGameStarted(true);
    setStartTime(Date.now());
    setCurrentSentence(sentenceList[Math.floor(Math.random() * sentenceList.length)]);
    setScore(0);
    setTimeLeft(120);
    setSentencesCompleted(0);
    setWpm(0);
    setTotalTyped(0);
    setGameOver(false);
  };

  const handleInputChange = (e) => {
    if (!gameStarted || gameOver) return;
    
    const value = e.target.value;
    setUserInput(value);
    setTotalTyped(prev => prev + 1);

    if (value === currentSentence) {
      const lengthBonus = Math.floor(currentSentence.length / 10);
      const timeBonus = Math.floor(timeLeft / 20);
      setScore(prev => prev + 20 + lengthBonus + timeBonus);
      setSentencesCompleted(prev => prev + 1);
      setCurrentSentence(sentenceList[Math.floor(Math.random() * sentenceList.length)]);
      setUserInput('');
    }
  };

  if (!gameStarted) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🏃‍♂️ Typing Marathon</h2>
        <p className="mb-8 text-xl text-plant-medium">A 2-minute typing marathon! Complete as many sentences as you can.</p>
        
        <div className="max-w-md mx-auto bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🏃‍♂️</div>
          <h3 className="text-2xl font-bold mb-4">Ready for the Marathon?</h3>
          <p className="mb-6 text-blue-100">2 minutes of intense typing challenge!</p>
          <Button 
            onClick={startGame}
            className="bg-white text-blue-600 hover:bg-blue-50 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg"
          >
            🚀 Start Marathon
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🏃‍♂️ Marathon Complete!</h2>
        
        <div className="max-w-lg mx-auto bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-6">Your Results</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{score}</div>
              <div className="text-sm">Score</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{wpm}</div>
              <div className="text-sm">WPM</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{sentencesCompleted}</div>
              <div className="text-sm">Sentences</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{totalTyped}</div>
              <div className="text-sm">Characters</div>
            </div>
          </div>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-blue-600 hover:bg-blue-50 font-bold text-lg px-8 py-3 rounded-2xl shadow-lg"
          >
            🔄 Run Again
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-4 flex items-center justify-center gap-2">🏃‍♂️ Typing Marathon</h2>
      
      {/* Stats Bar */}
      <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
        <div className="bg-blue-100 px-4 py-2 rounded-xl">
          ⏱️ {timeLeft}s
        </div>
        <div className="bg-indigo-100 px-4 py-2 rounded-xl">
          🏆 {score}
        </div>
        <div className="bg-green-100 px-4 py-2 rounded-xl">
          ⚡ {wpm} WPM
        </div>
        <div className="bg-purple-100 px-4 py-2 rounded-xl">
          📝 {sentencesCompleted}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
        <div 
          className="bg-gradient-to-r from-blue-600 to-indigo-700 h-3 rounded-full transition-all duration-300"
          style={{ width: `${(timeLeft / 120) * 100}%` }}
        ></div>
      </div>

      {/* Sentence Display */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-blue-300">
          <div className="text-xl font-mono mb-6 text-gray-700 leading-relaxed">
            {currentSentence}
          </div>
          
          <input
            type="text"
            value={userInput}
            onChange={handleInputChange}
            className="w-full text-lg font-mono p-4 border-2 border-blue-300 rounded-xl focus:border-blue-500 focus:outline-none"
            placeholder="Type the sentence..."
            autoFocus
          />
        </div>
      </div>
    </div>
  );
};

// Typing Blitz Game
const TypingBlitz = ({ onBack }) => {
  const [currentWord, setCurrentWord] = useState('');
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [wordsCompleted, setWordsCompleted] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [streak, setStreak] = useState(0);

  const wordList = [
    'quick', 'fast', 'rapid', 'swift', 'speedy', 'hasty', 'urgent', 'instant', 'immediate', 'prompt',
    'brisk', 'lively', 'energetic', 'dynamic', 'active', 'vibrant', 'powerful', 'intense', 'fierce', 'aggressive',
    'bold', 'brave', 'courageous', 'daring', 'fearless', 'heroic', 'mighty', 'strong', 'tough', 'robust'
  ];

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameStarted, gameOver]);

  const startGame = () => {
    setGameStarted(true);
    setCurrentWord(wordList[Math.floor(Math.random() * wordList.length)]);
    setScore(0);
    setTimeLeft(20);
    setWordsCompleted(0);
    setMultiplier(1);
    setStreak(0);
    setGameOver(false);
  };

  const handleInputChange = (e) => {
    if (!gameStarted || gameOver) return;
    
    const value = e.target.value;
    setUserInput(value);

    if (value === currentWord) {
      const baseScore = 10;
      const multiplierBonus = baseScore * multiplier;
      const streakBonus = Math.floor(streak / 3) * 5;
      
      setScore(prev => prev + multiplierBonus + streakBonus);
      setWordsCompleted(prev => prev + 1);
      setStreak(prev => prev + 1);
      
      // Increase multiplier every 5 words
      if ((wordsCompleted + 1) % 5 === 0) {
        setMultiplier(prev => Math.min(prev + 0.5, 3));
      }
      
      setCurrentWord(wordList[Math.floor(Math.random() * wordList.length)]);
      setUserInput('');
    } else if (value.length > currentWord.length) {
      setStreak(0);
      setMultiplier(1);
    }
  };

  if (!gameStarted) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">⚡ Typing Blitz</h2>
        <p className="mb-8 text-xl text-plant-medium">20 seconds of pure typing chaos! Build multipliers and streaks for massive scores.</p>
        
        <div className="max-w-md mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">⚡</div>
          <h3 className="text-2xl font-bold mb-4">Blitz Mode!</h3>
          <p className="mb-6 text-yellow-100">20 seconds of intense typing action!</p>
          <Button 
            onClick={startGame}
            className="bg-white text-yellow-600 hover:bg-yellow-50 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg"
          >
            ⚡ Start Blitz
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">⚡ Blitz Complete!</h2>
        
        <div className="max-w-lg mx-auto bg-gradient-to-r from-yellow-500 to-orange-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-6">Your Results</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{score}</div>
              <div className="text-sm">Score</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{wordsCompleted}</div>
              <div className="text-sm">Words</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{multiplier}x</div>
              <div className="text-sm">Multiplier</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{streak}</div>
              <div className="text-sm">Streak</div>
            </div>
          </div>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-yellow-600 hover:bg-yellow-50 font-bold text-lg px-8 py-3 rounded-2xl shadow-lg"
          >
            🔄 Blitz Again
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-4 flex items-center justify-center gap-2">⚡ Typing Blitz</h2>
      
      {/* Stats Bar */}
      <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
        <div className="bg-yellow-100 px-4 py-2 rounded-xl">
          ⏱️ {timeLeft}s
        </div>
        <div className="bg-orange-100 px-4 py-2 rounded-xl">
          🏆 {score}
        </div>
        <div className="bg-red-100 px-4 py-2 rounded-xl">
          🔥 {multiplier}x
        </div>
        <div className="bg-purple-100 px-4 py-2 rounded-xl">
          ⚡ {streak}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
        <div 
          className="bg-gradient-to-r from-yellow-500 to-orange-600 h-3 rounded-full transition-all duration-300"
          style={{ width: `${(timeLeft / 20) * 100}%` }}
        ></div>
      </div>

      {/* Word Display */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl p-12 shadow-2xl border-4 border-yellow-300 mb-8">
          <div className="text-6xl font-bold text-yellow-600 mb-4">{currentWord}</div>
          <div className="text-xl text-gray-600">Type this word!</div>
        </div>
        
        <input
          type="text"
          value={userInput}
          onChange={handleInputChange}
          className="w-full text-2xl font-mono p-6 border-4 border-yellow-300 rounded-2xl focus:border-yellow-500 focus:outline-none text-center"
          placeholder="Type here..."
          autoFocus
        />
      </div>
    </div>
  );
};

// Typing Puzzle Game
const TypingPuzzle = ({ onBack }) => {
  const [puzzle, setPuzzle] = useState('');
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [puzzlesCompleted, setPuzzlesCompleted] = useState(0);
  const [hint, setHint] = useState('');

  const puzzleList = [
    { word: 'computer', hint: 'A machine that processes information' },
    { word: 'keyboard', hint: 'You type on this device' },
    { word: 'internet', hint: 'Global network of computers' },
    { word: 'software', hint: 'Programs that run on computers' },
    { word: 'database', hint: 'Organized collection of information' },
    { word: 'algorithm', hint: 'Step-by-step problem solving method' },
    { word: 'encryption', hint: 'Converting data into secret code' },
    { word: 'firewall', hint: 'Security system for networks' },
    { word: 'protocol', hint: 'Rules for data communication' },
    { word: 'bandwidth', hint: 'Data transfer capacity' },
    { word: 'latency', hint: 'Time delay in data transmission' },
    { word: 'cache', hint: 'Temporary storage for faster access' },
    { word: 'server', hint: 'Computer that provides services' },
    { word: 'client', hint: 'Computer that requests services' },
    { word: 'router', hint: 'Device that directs network traffic' }
  ];

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameStarted, gameOver]);

  const startGame = () => {
    setGameStarted(true);
    const randomPuzzle = puzzleList[Math.floor(Math.random() * puzzleList.length)];
    setPuzzle(randomPuzzle.word);
    setHint(randomPuzzle.hint);
    setScore(0);
    setTimeLeft(90);
    setPuzzlesCompleted(0);
    setGameOver(false);
  };

  const handleInputChange = (e) => {
    if (!gameStarted || gameOver) return;
    
    const value = e.target.value.toLowerCase();
    setUserInput(value);

    if (value === puzzle.toLowerCase()) {
      const timeBonus = Math.floor(timeLeft / 10);
      const lengthBonus = Math.floor(puzzle.length / 2);
      setScore(prev => prev + 20 + timeBonus + lengthBonus);
      setPuzzlesCompleted(prev => prev + 1);
      
      const randomPuzzle = puzzleList[Math.floor(Math.random() * puzzleList.length)];
      setPuzzle(randomPuzzle.word);
      setHint(randomPuzzle.hint);
      setUserInput('');
    }
  };

  if (!gameStarted) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🧩 Typing Puzzle</h2>
        <p className="mb-8 text-xl text-plant-medium">Solve typing puzzles with hints! Think and type to solve each challenge.</p>
        
        <div className="max-w-md mx-auto bg-gradient-to-r from-teal-500 to-cyan-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🧩</div>
          <h3 className="text-2xl font-bold mb-4">Puzzle Time!</h3>
          <p className="mb-6 text-teal-100">Use hints to solve typing puzzles!</p>
          <Button 
            onClick={startGame}
            className="bg-white text-teal-600 hover:bg-teal-50 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg"
          >
            🧩 Start Puzzle
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">🧩 Puzzle Complete!</h2>
        
        <div className="max-w-lg mx-auto bg-gradient-to-r from-teal-500 to-cyan-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-6">Your Results</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{score}</div>
              <div className="text-sm">Score</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{puzzlesCompleted}</div>
              <div className="text-sm">Puzzles</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{Math.round(score / puzzlesCompleted)}</div>
              <div className="text-sm">Avg Score</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{timeLeft}s</div>
              <div className="text-sm">Time Left</div>
            </div>
          </div>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-teal-600 hover:bg-teal-50 font-bold text-lg px-8 py-3 rounded-2xl shadow-lg"
          >
            🔄 Puzzle Again
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-4 flex items-center justify-center gap-2">🧩 Typing Puzzle</h2>
      
      {/* Stats Bar */}
      <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
        <div className="bg-teal-100 px-4 py-2 rounded-xl">
          ⏱️ {timeLeft}s
        </div>
        <div className="bg-cyan-100 px-4 py-2 rounded-xl">
          🏆 {score}
        </div>
        <div className="bg-blue-100 px-4 py-2 rounded-xl">
          🧩 {puzzlesCompleted}
        </div>
        <div className="bg-green-100 px-4 py-2 rounded-xl">
          💡 Hint
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
        <div 
          className="bg-gradient-to-r from-teal-500 to-cyan-600 h-3 rounded-full transition-all duration-300"
          style={{ width: `${(timeLeft / 90) * 100}%` }}
        ></div>
      </div>

      {/* Puzzle Display */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-teal-300 mb-6">
          <div className="text-lg text-gray-600 mb-4">
            <strong>Hint:</strong> {hint}
          </div>
          <div className="text-2xl font-mono text-teal-600 mb-4">
            Word length: {puzzle.length} letters
          </div>
        </div>
        
        <input
          type="text"
          value={userInput}
          onChange={handleInputChange}
          className="w-full text-xl font-mono p-6 border-4 border-teal-300 rounded-2xl focus:border-teal-500 focus:outline-none text-center"
          placeholder="Type the word based on the hint..."
          autoFocus
        />
      </div>
    </div>
  );
};

// Typing Master Game
const TypingMaster = ({ onBack }) => {
  const [currentText, setCurrentText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(180);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [textsCompleted, setTextsCompleted] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [startTime, setStartTime] = useState(null);
  const [totalTyped, setTotalTyped] = useState(0);
  const [errors, setErrors] = useState(0);

  const textList = [
    'The art of typing is a skill that requires practice and dedication. Speed and accuracy are both important aspects of becoming a proficient typist.',
    'Technology has evolved rapidly over the past few decades, transforming the way we communicate and work in our daily lives.',
    'Education is the foundation of knowledge and understanding. It opens doors to new opportunities and helps us grow as individuals.',
    'Creativity is the ability to think outside the box and come up with innovative solutions to problems we face in life.',
    'Success is not just about achieving goals, but also about the journey and lessons learned along the way.',
    'Communication is essential in building relationships and understanding different perspectives from people around the world.',
    'Learning is a lifelong process that never truly ends. Every day brings new opportunities to gain knowledge and wisdom.',
    'Innovation drives progress and helps humanity advance in various fields including science, technology, and medicine.',
    'Collaboration brings together diverse skills and perspectives to achieve common goals and solve complex problems.',
    'Resilience is the ability to bounce back from challenges and continue moving forward despite obstacles.'
  ];

  useEffect(() => {
    if (gameStarted && !gameOver) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameStarted, gameOver]);

  useEffect(() => {
    if (gameStarted && startTime) {
      const elapsed = (Date.now() - startTime) / 1000 / 60; // minutes
      const currentWpm = Math.round((totalTyped / 5) / elapsed);
      setWpm(currentWpm);
    }
  }, [totalTyped, startTime, gameStarted]);

  const startGame = () => {
    setGameStarted(true);
    setStartTime(Date.now());
    setCurrentText(textList[Math.floor(Math.random() * textList.length)]);
    setScore(0);
    setTimeLeft(180);
    setTextsCompleted(0);
    setWpm(0);
    setAccuracy(100);
    setTotalTyped(0);
    setErrors(0);
    setGameOver(false);
  };

  const handleInputChange = (e) => {
    if (!gameStarted || gameOver) return;
    
    const value = e.target.value;
    setUserInput(value);
    setTotalTyped(prev => prev + 1);

    // Check for errors
    const currentLength = value.length;
    if (currentLength > 0) {
      const currentChar = value[currentLength - 1];
      const expectedChar = currentText[currentLength - 1];
      if (currentChar !== expectedChar) {
        setErrors(prev => prev + 1);
      }
    }

    if (value === currentText) {
      const lengthBonus = Math.floor(currentText.length / 10);
      const timeBonus = Math.floor(timeLeft / 30);
      const accuracyBonus = Math.floor(accuracy / 10);
      
      setScore(prev => prev + 50 + lengthBonus + timeBonus + accuracyBonus);
      setTextsCompleted(prev => prev + 1);
      setCurrentText(textList[Math.floor(Math.random() * textList.length)]);
      setUserInput('');
      setErrors(0);
    }
  };

  const calculateAccuracy = () => {
    if (totalTyped === 0) return 100;
    return Math.round(((totalTyped - errors) / totalTyped) * 100);
  };

  if (!gameStarted) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">👑 Typing Master</h2>
        <p className="mb-8 text-xl text-plant-medium">The ultimate typing challenge! 3 minutes of complex text typing with accuracy tracking.</p>
        
        <div className="max-w-md mx-auto bg-gradient-to-r from-purple-600 to-violet-700 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">👑</div>
          <h3 className="text-2xl font-bold mb-4">Master Challenge!</h3>
          <p className="mb-6 text-purple-100">3 minutes of advanced typing!</p>
          <Button 
            onClick={startGame}
            className="bg-white text-purple-600 hover:bg-purple-50 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg"
          >
            👑 Start Master
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  if (gameOver) {
    const finalAccuracy = calculateAccuracy();
    return (
      <div className="p-8 text-center">
        <h2 className="text-4xl font-extrabold mb-4 flex items-center justify-center gap-3">👑 Master Complete!</h2>
        
        <div className="max-w-lg mx-auto bg-gradient-to-r from-purple-600 to-violet-700 rounded-3xl p-8 text-white shadow-2xl">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold mb-6">Your Results</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{score}</div>
              <div className="text-sm">Score</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{wpm}</div>
              <div className="text-sm">WPM</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{finalAccuracy}%</div>
              <div className="text-sm">Accuracy</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-4">
              <div className="text-3xl font-bold">{textsCompleted}</div>
              <div className="text-sm">Texts</div>
            </div>
          </div>
          
          <Button 
            onClick={() => window.location.reload()}
            className="bg-white text-purple-600 hover:bg-purple-50 font-bold text-lg px-8 py-3 rounded-2xl shadow-lg"
          >
            🔄 Master Again
          </Button>
        </div>
        
        <Button onClick={onBack} className="mt-8 px-6 py-3 text-lg">Back to Games Hub</Button>
      </div>
    );
  }

  return (
    <div className="p-8 text-center">
      <h2 className="text-3xl font-extrabold mb-4 flex items-center justify-center gap-2">👑 Typing Master</h2>
      
      {/* Stats Bar */}
      <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
        <div className="bg-purple-100 px-4 py-2 rounded-xl">
          ⏱️ {timeLeft}s
        </div>
        <div className="bg-violet-100 px-4 py-2 rounded-xl">
          🏆 {score}
        </div>
        <div className="bg-green-100 px-4 py-2 rounded-xl">
          ⚡ {wpm} WPM
        </div>
        <div className="bg-blue-100 px-4 py-2 rounded-xl">
          🎯 {calculateAccuracy()}%
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
        <div 
          className="bg-gradient-to-r from-purple-600 to-violet-700 h-3 rounded-full transition-all duration-300"
          style={{ width: `${(timeLeft / 180) * 100}%` }}
        ></div>
      </div>

      {/* Text Display */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-purple-300">
          <div className="text-lg font-mono mb-6 text-gray-700 leading-relaxed">
            {currentText}
          </div>
          
          <input
            type="text"
            value={userInput}
            onChange={handleInputChange}
            className="w-full text-lg font-mono p-4 border-2 border-purple-300 rounded-xl focus:border-purple-500 focus:outline-none"
            placeholder="Type the text exactly..."
            autoFocus
          />
        </div>
      </div>
    </div>
  );
};

const Games: React.FC = () => {
  const { language, updateGameProgress, getGameProgress } = useAppContext();
  const [activeGame, setActiveGame] = useState(null);

  const translations = {
    en: {
      games: 'Games Center',
      wordMatch: 'Word Match',
      mathQuickfire: 'Math Quickfire',
      memoryFlip: 'Memory Flip',
      spellingBee: 'Spelling Bee',
      sentenceBuilder: 'Sentence Builder',
      ticTacToe: 'Tic Tac Toe',
      rockPaperScissors: 'Rock Paper Scissors',
      emojiQuiz: 'Emoji Quiz',
      triviaGame: 'Trivia Game',
      typingSpeedRacer: 'Typing Speed Racer',
      wordFall: 'Word Fall',
      keyboardSprint: 'Keyboard Sprint',
      typingRhythm: 'Typing Rhythm',
      typingNinja: 'Typing Ninja',
      typingMarathon: 'Typing Marathon',
      typingBlitz: 'Typing Blitz',
      typingPuzzle: 'Typing Puzzle',
      typingMaster: 'Typing Master',
      randomGame: 'Random Game',
      selectGame: 'Select a Game',
      educational: 'Educational',
      fun: 'Fun',
      challenging: 'Challenging',
      easy: 'Easy',
      medium: 'Medium',
      hard: 'Hard',
      play: 'Play',
      highScore: 'High Score',
      lastPlayed: 'Last Played',
      difficulty: 'Difficulty',
      players: 'Players',
      timeLimit: 'Time Limit'
    },
    ha: {
      games: 'Cibiyar Wasanni',
      wordMatch: 'Daidaita Kalmomi',
      mathQuickfire: 'Lissafi Sauri',
      memoryFlip: 'Tunawa da Juyawa',
      spellingBee: 'Rubutun Kalmomi',
      sentenceBuilder: 'Gina Jumloli',
      ticTacToe: 'Tic Tac Toe',
      rockPaperScissors: 'Dutse Takarda Almakashi',
      emojiQuiz: 'Tambayar Emoji',
      triviaGame: 'Wasan Tambaya',
      typingSpeedRacer: 'Rubutun Sauri',
      wordFall: 'Faɗuwar Kalmomi',
      keyboardSprint: 'Gudu na Keyboard',
      typingRhythm: 'Rubutun Rhythm',
      typingNinja: 'Rubutun Ninja',
      typingMarathon: 'Rubutun Marathon',
      typingBlitz: 'Rubutun Blitz',
      typingPuzzle: 'Rubutun Puzzle',
      typingMaster: 'Rubutun Master',
      randomGame: 'Wasan Bazuwar',
      selectGame: 'Zaɓi Wasa',
      educational: 'Ilimi',
      fun: 'Nishadi',
      challenging: 'Kalubale',
      easy: 'Sauki',
      medium: 'Matsakaici',
      hard: 'Wuyar',
      play: 'Kunna',
      highScore: 'Maki Mafi Girma',
      lastPlayed: 'An Kunna A Karshe',
      difficulty: 'Wuyar',
      players: 'Masu Kunna',
      timeLimit: 'Iyakacin Lokaci'
    },
    kr: {
      games: 'Cibiyar Wasanni',
      wordMatch: 'Daidaita Kalmomi',
      mathQuickfire: 'Lissafi Sauri',
      memoryFlip: 'Tunawa da Juyawa',
      spellingBee: 'Rubutun Kalmomi',
      sentenceBuilder: 'Gina Jumloli',
      ticTacToe: 'Tic Tac Toe',
      rockPaperScissors: 'Dutse Takarda Almakashi',
      emojiQuiz: 'Tambayar Emoji',
      triviaGame: 'Wasan Tambaya',
      typingSpeedRacer: 'Rubutun Sauri',
      wordFall: 'Faɗuwar Kalmomi',
      keyboardSprint: 'Gudu na Keyboard',
      typingRhythm: 'Rubutun Rhythm',
      typingNinja: 'Rubutun Ninja',
      typingMarathon: 'Rubutun Marathon',
      typingBlitz: 'Rubutun Blitz',
      typingPuzzle: 'Rubutun Puzzle',
      typingMaster: 'Rubutun Master',
      randomGame: 'Wasan Bazuwar',
      selectGame: 'Zaɓi Wasa',
      educational: 'Ilimi',
      fun: 'Nishadi',
      challenging: 'Kalubale',
      easy: 'Sauki',
      medium: 'Matsakaici',
      hard: 'Wuyar',
      play: 'Kunna',
      highScore: 'Maki Mafi Girma',
      lastPlayed: 'An Kunna A Karshe',
      difficulty: 'Wuyar',
      players: 'Masu Kunna',
      timeLimit: 'Iyakacin Lokaci'
    }
  };

  const t = translations[language];

  const games = [
    {
      id: 'wordMatch',
      title: t.wordMatch,
      emoji: '🧩',
      description: 'Match English words with pictures and descriptions',
      category: t.educational,
      difficulty: t.easy,
      players: '1',
      timeLimit: '5 min',
      highScore: '95%',
      color: 'from-blue-500 to-purple-600',
      bgColor: 'from-blue-50 to-purple-50',
      borderColor: 'border-blue-200',
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      id: 'mathQuickfire',
      title: t.mathQuickfire,
      emoji: '⚡',
      description: 'Solve math problems quickly to earn points',
      category: t.educational,
      difficulty: t.medium,
      players: '1',
      timeLimit: '2 min',
      highScore: '87%',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
      borderColor: 'border-green-200',
      icon: <Zap className="w-6 h-6" />
    },
    {
      id: 'memoryFlip',
      title: t.memoryFlip,
      emoji: '🧠',
      description: 'Find matching pairs by remembering card positions',
      category: t.fun,
      difficulty: t.medium,
      players: '1-2',
      timeLimit: '3 min',
      highScore: '92%',
      color: 'from-orange-500 to-red-600',
      bgColor: 'from-orange-50 to-red-50',
      borderColor: 'border-orange-200',
      icon: <Brain className="w-6 h-6" />
    },
    {
      id: 'spellingBee',
      title: t.spellingBee,
      emoji: '🐝',
      description: 'Spell words correctly to advance levels',
      category: t.educational,
      difficulty: t.hard,
      players: '1',
      timeLimit: '4 min',
      highScore: '78%',
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'from-yellow-50 to-orange-50',
      borderColor: 'border-yellow-200',
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      id: 'sentenceBuilder',
      title: t.sentenceBuilder,
      emoji: '🏗️',
      description: 'Build correct sentences from word pieces',
      category: t.educational,
      difficulty: t.medium,
      players: '1',
      timeLimit: '6 min',
      highScore: '89%',
      color: 'from-purple-500 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50',
      borderColor: 'border-purple-200',
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      id: 'ticTacToe',
      title: t.ticTacToe,
      emoji: '⭕',
      description: 'Classic X and O game for two players',
      category: t.fun,
      difficulty: t.easy,
      players: '2',
      timeLimit: '2 min',
      highScore: 'Wins: 15',
      color: 'from-indigo-500 to-blue-600',
      bgColor: 'from-indigo-50 to-blue-50',
      borderColor: 'border-indigo-200',
      icon: <Target className="w-6 h-6" />
    },
    {
      id: 'rockPaperScissors',
      title: t.rockPaperScissors,
      emoji: '✂️',
      description: 'Play against the computer in this classic game',
      category: t.fun,
      difficulty: t.easy,
      players: '1',
      timeLimit: '1 min',
      highScore: 'Wins: 8',
      color: 'from-teal-500 to-cyan-600',
      bgColor: 'from-teal-50 to-cyan-50',
      borderColor: 'border-teal-200',
      icon: <Gamepad2 className="w-6 h-6" />
    },
    {
      id: 'emojiQuiz',
      title: t.emojiQuiz,
      emoji: '😊',
      description: 'Guess words and phrases from emoji clues',
      category: t.fun,
      difficulty: t.medium,
      players: '1-4',
      timeLimit: '5 min',
      highScore: '85%',
      color: 'from-pink-500 to-rose-600',
      bgColor: 'from-pink-50 to-rose-50',
      borderColor: 'border-pink-200',
      icon: <Users className="w-6 h-6" />
    },
    {
      id: 'triviaGame',
      title: t.triviaGame,
      emoji: '🎯',
      description: 'Answer questions about various topics',
      category: t.educational,
      difficulty: t.hard,
      players: '1-4',
      timeLimit: '8 min',
      highScore: '76%',
      color: 'from-red-500 to-pink-600',
      bgColor: 'from-red-50 to-pink-50',
      borderColor: 'border-red-200',
      icon: <Trophy className="w-6 h-6" />
    },
    {
      id: 'typingSpeedRacer',
      title: t.typingSpeedRacer,
      emoji: '🏁',
      description: 'Race against time! Type as many words as you can in 60 seconds',
      category: t.educational,
      difficulty: t.medium,
      players: '1',
      timeLimit: '1 min',
      highScore: '45 WPM',
      color: 'from-blue-500 to-purple-600',
      bgColor: 'from-blue-50 to-purple-50',
      borderColor: 'border-blue-200',
      icon: <Zap className="w-6 h-6" />
    },
    {
      id: 'wordFall',
      title: t.wordFall,
      emoji: '🍎',
      description: 'Type the falling words before they hit the ground!',
      category: t.fun,
      difficulty: t.easy,
      players: '1',
      timeLimit: '3 min',
      highScore: '120 pts',
      color: 'from-orange-500 to-red-600',
      bgColor: 'from-orange-50 to-red-50',
      borderColor: 'border-orange-200',
      icon: <Target className="w-6 h-6" />
    },
    {
      id: 'keyboardSprint',
      title: t.keyboardSprint,
      emoji: '🏃',
      description: 'Type letters as fast as you can! Build streaks for bonus points',
      category: t.educational,
      difficulty: t.medium,
      players: '1',
      timeLimit: '30 sec',
      highScore: '85 pts',
      color: 'from-green-500 to-emerald-600',
      bgColor: 'from-green-50 to-emerald-50',
      borderColor: 'border-green-200',
      icon: <Zap className="w-6 h-6" />
    },
    {
      id: 'typingRhythm',
      title: t.typingRhythm,
      emoji: '🎵',
      description: 'Find your typing rhythm! Build combos and level up for bonus points',
      category: t.fun,
      difficulty: t.medium,
      players: '1',
      timeLimit: '45 sec',
      highScore: '120 pts',
      color: 'from-purple-500 to-pink-600',
      bgColor: 'from-purple-50 to-pink-50',
      borderColor: 'border-purple-200',
      icon: <Zap className="w-6 h-6" />
    },
    {
      id: 'typingNinja',
      title: t.typingNinja,
      emoji: '🥷',
      description: 'Type the falling words before they reach the ground! Be a typing ninja!',
      category: t.fun,
      difficulty: t.hard,
      players: '1',
      timeLimit: '2 min',
      highScore: '200 pts',
      color: 'from-gray-700 to-black',
      bgColor: 'from-gray-50 to-black-50',
      borderColor: 'border-gray-200',
      icon: <Target className="w-6 h-6" />
    },
    {
      id: 'typingMarathon',
      title: t.typingMarathon,
      emoji: '🏃‍♂️',
      description: 'A 2-minute typing marathon! Complete as many sentences as you can',
      category: t.educational,
      difficulty: t.hard,
      players: '1',
      timeLimit: '2 min',
      highScore: '180 pts',
      color: 'from-blue-600 to-indigo-700',
      bgColor: 'from-blue-50 to-indigo-50',
      borderColor: 'border-blue-200',
      icon: <Zap className="w-6 h-6" />
    },
    {
      id: 'typingBlitz',
      title: t.typingBlitz,
      emoji: '⚡',
      description: '20 seconds of pure typing chaos! Build multipliers and streaks for massive scores',
      category: t.fun,
      difficulty: t.medium,
      players: '1',
      timeLimit: '20 sec',
      highScore: '150 pts',
      color: 'from-yellow-500 to-orange-600',
      bgColor: 'from-yellow-50 to-orange-50',
      borderColor: 'border-yellow-200',
      icon: <Zap className="w-6 h-6" />
    },
    {
      id: 'typingPuzzle',
      title: t.typingPuzzle,
      emoji: '🧩',
      description: 'Solve typing puzzles with hints! Think and type to solve each challenge',
      category: t.educational,
      difficulty: t.medium,
      players: '1',
      timeLimit: '90 sec',
      highScore: '100 pts',
      color: 'from-teal-500 to-cyan-600',
      bgColor: 'from-teal-50 to-cyan-50',
      borderColor: 'border-teal-200',
      icon: <Brain className="w-6 h-6" />
    },
    {
      id: 'typingMaster',
      title: t.typingMaster,
      emoji: '👑',
      description: 'The ultimate typing challenge! 3 minutes of complex text typing with accuracy tracking',
      category: t.educational,
      difficulty: t.hard,
      players: '1',
      timeLimit: '3 min',
      highScore: '250 pts',
      color: 'from-purple-600 to-violet-700',
      bgColor: 'from-purple-50 to-violet-50',
      borderColor: 'border-purple-200',
      icon: <Trophy className="w-6 h-6" />
    }
  ];

  const handleBack = () => setActiveGame(null);
  const handleRandomGame = () => {
    const randomIndex = Math.floor(Math.random() * games.length);
    setActiveGame(games[randomIndex].id);
  };

  if (activeGame) {
    // Return the specific game component
    const gameComponents = {
      wordMatch: <WordMatch onBack={handleBack} />,
      mathQuickfire: <MathQuickfire onBack={handleBack} />,
      memoryFlip: <MemoryFlip onBack={handleBack} />,
      spellingBee: <SpellingBee onBack={handleBack} />,
      sentenceBuilder: <SentenceBuilder onBack={handleBack} />,
      ticTacToe: <TicTacToe onBack={handleBack} />,
      rockPaperScissors: <RockPaperScissors onBack={handleBack} />,
      emojiQuiz: <EmojiQuiz onBack={handleBack} />,
      triviaGame: <TriviaGame onBack={handleBack} />,
      typingSpeedRacer: <TypingSpeedRacer onBack={handleBack} />,
      wordFall: <WordFall onBack={handleBack} />,
      keyboardSprint: <KeyboardSprint onBack={handleBack} />,
      typingRhythm: <TypingRhythm onBack={handleBack} />,
      typingNinja: <TypingNinja onBack={handleBack} />,
      typingMarathon: <TypingMarathon onBack={handleBack} />,
      typingBlitz: <TypingBlitz onBack={handleBack} />,
      typingPuzzle: <TypingPuzzle onBack={handleBack} />,
      typingMaster: <TypingMaster onBack={handleBack} />
    };
    return gameComponents[activeGame] || <div>Game not found</div>;
  }

  return (
    <div className="space-y-8 px-8 py-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 p-8 text-white shadow-2xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
                🎮 {t.games}
              </h1>
              <p className="text-xl text-white/90 font-medium">
                Learn through fun and interactive games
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
                <div className="text-2xl font-bold">18</div>
                <div className="text-sm text-white/80 font-medium">Games</div>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
                <div className="text-2xl font-bold">
                  {(() => {
                    const allProgress = games.map(game => getGameProgress(game.id));
                    const maxScore = Math.max(...allProgress.map(p => p.highScore), 0);
                    return maxScore;
                  })()}
                </div>
                <div className="text-sm text-white/80 font-medium">High Score</div>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
                <div className="text-2xl font-bold">
                  {(() => {
                    const allProgress = games.map(game => getGameProgress(game.id));
                    const totalGames = allProgress.reduce((sum, p) => sum + p.totalGames, 0);
                    return totalGames;
                  })()}
                </div>
                <div className="text-sm text-white/80 font-medium">Games Played</div>
              </div>
              <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-4 text-center border border-white/20">
                <div className="text-2xl font-bold">
                  {(() => {
                    const allProgress = games.map(game => getGameProgress(game.id));
                    const totalTime = allProgress.reduce((sum, p) => sum + p.timeSpent, 0);
                    return `${Math.round(totalTime)}m`;
                  })()}
                </div>
                <div className="text-sm text-white/80 font-medium">Time Spent</div>
              </div>
            </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-plant-dark mb-2">{t.selectGame}</h2>
            <p className="text-plant-deep text-lg">Choose a game to start playing and learning</p>
          </div>
          <Button 
            onClick={handleRandomGame}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-2xl px-6 py-3 shadow-lg"
          >
            🎲 {t.randomGame}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => (
            <div 
            key={game.id}
              className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-plant-pale/50 transform hover:-translate-y-2 cursor-pointer"
            onClick={() => setActiveGame(game.id)}
            >
              {/* Progress Bar */}
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${game.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left`}></div>
              
              {/* Background Pattern */}
              <div className={`absolute top-0 right-0 w-32 h-32 ${game.bgColor} rounded-full -translate-y-16 translate-x-16`}></div>
              
              <div className="p-6 relative z-10">
                {/* Header */}
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${game.color} rounded-3xl flex items-center justify-center text-3xl shadow-lg border-4 border-white`}>
                    {game.emoji}
                  </div>
                  <div>
                    <h3 className="font-bold text-plant-dark text-xl mb-1">{game.title}</h3>
                    <p className="text-plant-deep font-medium">{game.category}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-plant-deep text-sm mb-4">{game.description}</p>

                {/* Game Stats */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-plant-deep">{t.difficulty}:</span>
                    <span className="font-bold text-plant-dark">{game.difficulty}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-plant-deep">{t.players}:</span>
                    <span className="font-bold text-plant-dark">{game.players}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-plant-deep">{t.timeLimit}:</span>
                    <span className="font-bold text-plant-dark">{game.timeLimit}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-plant-deep">{t.highScore}:</span>
                    <span className="font-bold text-green-600">
                      {(() => {
                        const progress = getGameProgress(game.id);
                        return progress.highScore > 0 ? progress.highScore : 'N/A';
                      })()}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  className={`w-full py-3 bg-gradient-to-r ${game.color} text-white font-bold text-lg rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-white/30`}
                >
                  {t.play}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Games; 