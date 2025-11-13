"use client";

import React, { useState } from 'react';
import type { QuizData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle, XCircle } from 'lucide-react';

interface QuizViewProps {
  quiz: QuizData;
  onComplete: () => void;
}

export function QuizView({ quiz, onComplete }: QuizViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setShowFeedback(true);
  };

  const handleNextQuestion = () => {
    setShowFeedback(false);
    setFeedback(null);
    setSelectedAnswer(null);

    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      setTimeout(onComplete, 1000);
    }
  };

  if (isFinished) {
    return (
      <div className="text-center p-4">
        <h3 className="text-lg font-bold mb-2">Quiz Complete!</h3>
        <p>Your final score is: <span className="font-bold text-primary">{score} / {quiz.questions.length}</span></p>
      </div>
    );
  }

  return (
    <Card className="w-full border-none shadow-none bg-transparent">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="text-base font-semibold">{currentQuestionIndex + 1}. {currentQuestion.question}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <RadioGroup
          value={selectedAnswer ?? undefined}
          onValueChange={setSelectedAnswer}
          disabled={showFeedback}
        >
          {currentQuestion.options.map((option, index) => {
            const isCorrect = option === currentQuestion.correctAnswer;
            const isSelected = option === selectedAnswer;
            
            return (
              <div
                key={index}
                className={`flex items-center space-x-2 p-3 rounded-md border transition-all ${
                    showFeedback && isCorrect ? 'bg-green-100 dark:bg-green-900 border-green-400' : ''
                } ${
                    showFeedback && isSelected && !isCorrect ? 'bg-red-100 dark:bg-red-900 border-red-400' : ''
                }`}
              >
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">{option}</Label>
                {showFeedback && isCorrect && <CheckCircle className="h-5 w-5 text-green-600" />}
                {showFeedback && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-600" />}
              </div>
            );
          })}
        </RadioGroup>
      </CardContent>
      <CardFooter className="p-0 mt-4 flex justify-end">
        {showFeedback ? (
          <Button onClick={handleNextQuestion}>
            {currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </Button>
        ) : (
          <Button onClick={handleAnswerSubmit} disabled={!selectedAnswer}>
            Submit Answer
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
