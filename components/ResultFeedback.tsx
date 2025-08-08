import { Button } from './ui/button';

interface ResultFeedbackProps {
  selectedAnswer: string;
  correctAnswer: string;
  onNextQuestion: () => void;
}

export function ResultFeedback({ selectedAnswer, correctAnswer, onNextQuestion }: ResultFeedbackProps) {
  const isCorrect = selectedAnswer === correctAnswer;

  return (
    <div className="text-center space-y-4">
      <div className={`p-4 rounded-lg ${
        isCorrect
          ? 'bg-green-50 text-green-800 border border-green-200' 
          : 'bg-red-50 text-red-800 border border-red-200'
      }`}>
        {isCorrect ? (
          <p className="font-semibold">🎉 Sugoi! You're a true anime connoisseur!</p>
        ) : (
          <p className="font-semibold">
            ❌ Gomen! The correct answer was "{correctAnswer}"
          </p>
        )}
      </div>
      
      <Button onClick={onNextQuestion} className="w-full md:w-auto">
        Next Episode
      </Button>
    </div>
  );
}