import { useState, useCallback } from 'react';
import { StartScreen } from './StartScreen';
import { GameHeader } from './GameHeader';
import { QuestionCard } from './QuestionCard';
import { ANIME_QUESTIONS, getRandomQuestions, type AnimeQuestion } from '../data/anime-questions';

type DifficultyMode = 'all' | 'classic' | 'modern' | 'popular';
type GameStats = {
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  currentStreak: number;
  bestStreak: number;
};

export function AnimeGuessingGame() {
  const [currentQuestion, setCurrentQuestion] = useState<AnimeQuestion | null>(null);
  const [usedQuestionIds, setUsedQuestionIds] = useState<Set<number>>(new Set());
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [difficulty, setDifficulty] = useState<DifficultyMode>('all');
  const [gameStats, setGameStats] = useState<GameStats>({
    totalQuestions: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    currentStreak: 0,
    bestStreak: 0
  });

  const getQuestionPool = useCallback(() => {
    switch (difficulty) {
      case 'classic':
        return ANIME_QUESTIONS.filter(q => q.year && q.year <= 2010);
      case 'modern':
        return ANIME_QUESTIONS.filter(q => q.year && q.year >= 2015);
      case 'popular':
        // Popular series based on well-known titles
        const popularTitles = [
          'Naruto', 'One Piece', 'Dragon Ball Z', 'Attack on Titan', 'Death Note',
          'My Hero Academia', 'Demon Slayer', 'Your Name', 'Spirited Away', 'Fullmetal Alchemist: Brotherhood'
        ];
        return ANIME_QUESTIONS.filter(q => popularTitles.includes(q.correctAnswer));
      default:
        return ANIME_QUESTIONS;
    }
  }, [difficulty]);

  const getRandomQuestion = useCallback(() => {
    const availableQuestions = getQuestionPool().filter(q => !usedQuestionIds.has(q.id));
    
    // If we've used all questions, reset the used set
    if (availableQuestions.length === 0) {
      setUsedQuestionIds(new Set());
      const allQuestions = getQuestionPool();
      const randomIndex = Math.floor(Math.random() * allQuestions.length);
      return allQuestions[randomIndex];
    }
    
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    return availableQuestions[randomIndex];
  }, [getQuestionPool, usedQuestionIds]);

  const startNewQuestion = useCallback(() => {
    setIsLoading(true);
    setSelectedAnswer(null);
    setShowResult(false);
    
    // Show the racing animation for 2.5 seconds
    setTimeout(() => {
      const newQuestion = getRandomQuestion();
      setCurrentQuestion(newQuestion);
      setUsedQuestionIds(prev => new Set(prev).add(newQuestion.id));
      setIsLoading(false);
    }, 2500);
  }, [getRandomQuestion]);

  const handleAnswerSelect = (answer: string) => {
    if (showResult || !currentQuestion) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);
    setTotalAnswered(prev => prev + 1);
    
    const isCorrect = answer === currentQuestion.correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      setGameStats(prev => ({
        ...prev,
        correctAnswers: prev.correctAnswers + 1,
        currentStreak: prev.currentStreak + 1,
        bestStreak: Math.max(prev.bestStreak, prev.currentStreak + 1),
        totalQuestions: prev.totalQuestions + 1
      }));
    } else {
      setGameStats(prev => ({
        ...prev,
        wrongAnswers: prev.wrongAnswers + 1,
        currentStreak: 0,
        totalQuestions: prev.totalQuestions + 1
      }));
    }
  };

  const startGame = (selectedDifficulty: DifficultyMode = 'all') => {
    setGameStarted(true);
    setDifficulty(selectedDifficulty);
    setScore(0);
    setTotalAnswered(0);
    setUsedQuestionIds(new Set());
    setGameStats({
      totalQuestions: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      currentStreak: 0,
      bestStreak: 0
    });
    startNewQuestion();
  };

  const resetGame = () => {
    setGameStarted(false);
    setCurrentQuestion(null);
    setScore(0);
    setTotalAnswered(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setUsedQuestionIds(new Set());
    setDifficulty('all');
    setGameStats({
      totalQuestions: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      currentStreak: 0,
      bestStreak: 0
    });
  };

  if (!gameStarted) {
    return <StartScreen onStartGame={startGame} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
      <div className="max-w-4xl mx-auto">
        <GameHeader 
          score={score}
          totalAnswered={totalAnswered}
          gameStats={gameStats}
          difficulty={difficulty}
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
        
        {totalAnswered > 0 && (
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>
              Database: {getQuestionPool().length} anime series • 
              Mode: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} • 
              Current Streak: {gameStats.currentStreak} • 
              Best Streak: {gameStats.bestStreak}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}