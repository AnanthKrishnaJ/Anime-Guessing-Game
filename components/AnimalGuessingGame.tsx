import { useState } from 'react';
import { StartScreen } from './StartScreen';
import { GameHeader } from './GameHeader';
import { QuestionCard } from './QuestionCard';
import { ANIMAL_QUESTIONS, type AnimalQuestion } from '../data/animal-questions';

export function AnimalGuessingGame() {
  const [currentQuestion, setCurrentQuestion] = useState<AnimalQuestion | null>(null);
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  const getRandomQuestion = () => {
    const randomIndex = Math.floor(Math.random() * ANIMAL_QUESTIONS.length);
    return ANIMAL_QUESTIONS[randomIndex];
  };

  const startNewQuestion = () => {
    setIsLoading(true);
    setSelectedAnswer(null);
    setShowResult(false);
    
    // Simulate loading time for "exploring the wild"
    setTimeout(() => {
      const newQuestion = getRandomQuestion();
      setCurrentQuestion(newQuestion);
      setIsLoading(false);
    }, 2000);
  };

  const handleAnswerSelect = (answer: string) => {
    if (showResult || !currentQuestion) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);
    setTotalAnswered(prev => prev + 1);
    
    if (answer === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setTotalAnswered(0);
    startNewQuestion();
  };

  const resetGame = () => {
    setGameStarted(false);
    setCurrentQuestion(null);
    setScore(0);
    setTotalAnswered(0);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  if (!gameStarted) {
    return <StartScreen onStartGame={startGame} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        <GameHeader 
          score={score}
          totalAnswered={totalAnswered}
          onResetGame={resetGame}
        />
        
        <QuestionCard
          currentQuestion={currentQuestion}
          isLoading={isLoading}
          selectedAnswer={selectedAnswer}
          showResult={showResult}
          onAnswerSelect={handleAnswerSelect}
          onNextQuestion={startNewQuestion}
        />
      </div>
    </div>
  );
}