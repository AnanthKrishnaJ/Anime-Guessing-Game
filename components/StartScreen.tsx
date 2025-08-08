import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Trophy, Star, Clock, Flame } from 'lucide-react';

type DifficultyMode = 'all' | 'classic' | 'modern' | 'popular';

interface StartScreenProps {
  onStartGame: (difficulty: DifficultyMode) => void;
}

export function StartScreen({ onStartGame }: StartScreenProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyMode>('all');

  const difficultyOptions = [
    {
      id: 'all' as DifficultyMode,
      name: 'All Anime',
      icon: <Trophy className="w-5 h-5" />,
      description: '75+ anime from all eras and genres',
      color: 'bg-purple-100 text-purple-800 border-purple-200'
    },
    {
      id: 'classic' as DifficultyMode,
      name: 'Classic Era',
      icon: <Star className="w-5 h-5" />,
      description: 'Anime from the golden age (pre-2010)',
      color: 'bg-amber-100 text-amber-800 border-amber-200'
    },
    {
      id: 'modern' as DifficultyMode,
      name: 'Modern Era',
      icon: <Clock className="w-5 h-5" />,
      description: 'Recent anime hits (2015+)',
      color: 'bg-blue-100 text-blue-800 border-blue-200'
    },
    {
      id: 'popular' as DifficultyMode,
      name: 'Popular Only',
      icon: <Flame className="w-5 h-5" />,
      description: 'Most mainstream and recognizable series',
      color: 'bg-red-100 text-red-800 border-red-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-3xl">
            <Trophy className="w-8 h-8 text-yellow-500" />
            Ultimate Anime Guessing Game
          </CardTitle>
          <p className="text-muted-foreground text-lg mt-2">
            Test your otaku knowledge with our massive anime database!
          </p>
          <Badge variant="secondary" className="mx-auto w-fit mt-2">
            75+ Anime Series • Randomized Answers • Comprehensive Database
          </Badge>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-4 text-center">Choose Your Challenge</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {difficultyOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedDifficulty(option.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all hover:scale-105 ${
                    selectedDifficulty === option.id
                      ? 'border-primary bg-primary/5 shadow-md'
                      : 'border-border bg-card hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${option.color}`}>
                      {option.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-base">{option.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {option.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          <div className="text-center space-y-4">
            <Button 
              onClick={() => onStartGame(selectedDifficulty)} 
              className="w-full text-lg py-6"
              size="lg"
            >
              Start Anime Adventure
            </Button>
            
            <div className="text-sm text-muted-foreground space-y-1">
              <p>🎯 Multiple choice questions with randomized answer positions</p>
              <p>📊 Track your accuracy and streak records</p>
              <p>🏃‍♀️ Uma Musume loading animations for authentic anime feel</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}