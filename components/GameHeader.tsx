import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { RotateCcw, Target, Zap, Star } from 'lucide-react';

type DifficultyMode = 'all' | 'classic' | 'modern' | 'popular';
type GameStats = {
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  currentStreak: number;
  bestStreak: number;
};

interface GameHeaderProps {
  score: number;
  totalAnswered: number;
  gameStats: GameStats;
  difficulty: DifficultyMode;
  onResetGame: () => void;
}

export function GameHeader({ score, totalAnswered, gameStats, difficulty, onResetGame }: GameHeaderProps) {
  const accuracy = totalAnswered > 0 ? (score / totalAnswered) * 100 : 0;
  
  const getDifficultyDisplay = (mode: DifficultyMode) => {
    switch (mode) {
      case 'classic': return { name: 'Classic Era', icon: <Star className="w-3 h-3" />, color: 'bg-amber-100 text-amber-800' };
      case 'modern': return { name: 'Modern Era', icon: <Zap className="w-3 h-3" />, color: 'bg-blue-100 text-blue-800' };
      case 'popular': return { name: 'Popular Only', icon: <Target className="w-3 h-3" />, color: 'bg-red-100 text-red-800' };
      default: return { name: 'All Anime', icon: <Star className="w-3 h-3" />, color: 'bg-purple-100 text-purple-800' };
    }
  };

  const difficultyInfo = getDifficultyDisplay(difficulty);

  const getOtakuLevel = (accuracy: number, streak: number) => {
    if (accuracy >= 90 && streak >= 10) return { level: 'Legendary Otaku', color: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' };
    if (accuracy >= 80 && streak >= 7) return { level: 'Master Weeb', color: 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' };
    if (accuracy >= 70 && streak >= 5) return { level: 'Seasoned Fan', color: 'default' };
    if (accuracy >= 60) return { level: 'Anime Enthusiast', color: 'secondary' };
    if (accuracy >= 50) return { level: 'Casual Viewer', color: 'outline' };
    return { level: 'Anime Newbie', color: 'destructive' };
  };

  const otakuStatus = totalAnswered > 0 ? getOtakuLevel(accuracy, gameStats.currentStreak) : null;

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Ultimate Anime Quiz</h1>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={difficultyInfo.color}>
                {difficultyInfo.icon}
                <span className="ml-1">{difficultyInfo.name}</span>
              </Badge>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={onResetGame}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset Game
          </Button>
        </div>
        
        <div className="flex flex-col gap-2 text-right">
          <div className="flex gap-3">
            <Badge variant="secondary" className="text-base px-3 py-1">
              Score: {score}/{totalAnswered}
            </Badge>
            {otakuStatus && (
              <Badge variant={otakuStatus.color as any} className={`text-base px-3 py-1 ${otakuStatus.color.includes('gradient') ? otakuStatus.color : ''}`}>
                {otakuStatus.level}
              </Badge>
            )}
          </div>
          
          {totalAnswered > 0 && (
            <div className="flex gap-3 text-sm">
              <Badge variant="outline" className="flex items-center gap-1">
                <Zap className="w-3 h-3" />
                Streak: {gameStats.currentStreak}
              </Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <Target className="w-3 h-3" />
                Best: {gameStats.bestStreak}
              </Badge>
            </div>
          )}
        </div>
      </div>

      {/* Progress and Stats */}
      {totalAnswered > 0 && (
        <div className="mb-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-3 text-center border">
              <div className="text-2xl font-bold text-green-600">{accuracy.toFixed(0)}%</div>
              <div className="text-xs text-muted-foreground">Accuracy</div>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border">
              <div className="text-2xl font-bold text-blue-600">{gameStats.correctAnswers}</div>
              <div className="text-xs text-muted-foreground">Correct</div>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border">
              <div className="text-2xl font-bold text-red-600">{gameStats.wrongAnswers}</div>
              <div className="text-xs text-muted-foreground">Wrong</div>
            </div>
            <div className="bg-white rounded-lg p-3 text-center border">
              <div className="text-2xl font-bold text-purple-600">{gameStats.totalQuestions}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Otaku Knowledge Progress</span>
              <span className="text-sm text-muted-foreground">{totalAnswered} anime encountered</span>
            </div>
            <Progress value={accuracy} className="h-3" />
          </div>
        </div>
      )}
    </>
  );
}