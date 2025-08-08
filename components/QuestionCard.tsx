import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Image as ImageIcon } from 'lucide-react';
import { ResultFeedback } from './ResultFeedback';
import type { AnimeQuestion } from '../data/anime-questions';
import { useMemo } from 'react';

interface QuestionCardProps {
  currentQuestion: AnimeQuestion | null;
  isLoading: boolean;
  selectedAnswer: string | null;
  showResult: boolean;
  onAnswerSelect: (answer: string) => void;
  onNextQuestion: () => void;
}

export function QuestionCard({ 
  currentQuestion, 
  isLoading, 
  selectedAnswer, 
  showResult, 
  onAnswerSelect, 
  onNextQuestion 
}: QuestionCardProps) {
  // Randomize answer positions
  const shuffledOptions = useMemo(() => {
    if (!currentQuestion) return [];
    const options = [...currentQuestion.options];
    // Fisher-Yates shuffle algorithm
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    return options;
  }, [currentQuestion]);

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="mb-4">
              <img 
                src="https://tenor.com/view/pretty-derby-matikane-tannhauser-anime-girl-gif-13234024330359809043.gif"
                alt="Uma Musume running animation"
                className="w-32 h-32 object-contain"
                style={{ imageRendering: 'auto' }}
              />
            </div>
            <p className="text-muted-foreground text-center">
              Racing to find the perfect anime scene...
            </p>
          </div>
        ) : currentQuestion ? (
          <div className="space-y-6">
            {/* Image */}
            <div className="relative aspect-video bg-muted rounded-lg overflow-hidden border">
              <ImageWithFallback
                src={currentQuestion.imageUrl}
                alt={`Scene from ${currentQuestion.correctAnswer}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.log('Image failed to load:', currentQuestion.imageUrl);
                }}
              />
              {/* Fallback overlay for better visual feedback */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-md text-sm">
                <ImageIcon className="w-4 h-4 inline mr-2" />
                Anime Scene
              </div>
            </div>

            {/* Question */}
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-2">Which anime is this?</h2>
              <p className="text-muted-foreground">{currentQuestion.description}</p>
            </div>

            {/* Options - Now randomized */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {shuffledOptions.map((option, index) => {
                let buttonVariant: "default" | "secondary" | "destructive" = "secondary";
                
                if (showResult && selectedAnswer) {
                  if (option === currentQuestion.correctAnswer) {
                    buttonVariant = "default";
                  } else if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
                    buttonVariant = "destructive";
                  }
                }

                return (
                  <Button
                    key={`${currentQuestion.id}-${option}`}
                    variant={buttonVariant}
                    className="h-12 justify-start"
                    onClick={() => onAnswerSelect(option)}
                    disabled={showResult}
                  >
                    {option}
                  </Button>
                );
              })}
            </div>

            {/* Result */}
            {showResult && selectedAnswer && (
              <ResultFeedback
                selectedAnswer={selectedAnswer}
                correctAnswer={currentQuestion.correctAnswer}
                onNextQuestion={onNextQuestion}
              />
            )}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}