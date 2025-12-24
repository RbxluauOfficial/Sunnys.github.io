
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizModuleProps {
  quiz: QuizQuestion[];
}

const QuizModule: React.FC<QuizModuleProps> = ({ quiz }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | string | null)[]>(new Array(quiz.length).fill(null));
  const [showExplanation, setShowExplanation] = useState<boolean[]>(new Array(quiz.length).fill(false));
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleMCAnswer = (idx: number) => {
    if (isSubmitted) return;
    const newAnswers = [...userAnswers];
    newAnswers[currentIdx] = idx;
    setUserAnswers(newAnswers);
    
    const newExplanations = [...showExplanation];
    newExplanations[currentIdx] = true;
    setShowExplanation(newExplanations);
  };

  const handleSAAnswer = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (isSubmitted) return;
    const newAnswers = [...userAnswers];
    newAnswers[currentIdx] = e.target.value;
    setUserAnswers(newAnswers);
  };

  const calculateScore = () => {
    let correctCount = 0;
    quiz.forEach((q, i) => {
      if (q.type === 'mc') {
        if (userAnswers[i] === q.correctAnswerIndex) correctCount++;
      } else {
        if (userAnswers[i] && (userAnswers[i] as string).length > 5) correctCount++;
      }
    });
    return (correctCount / quiz.length) * 10;
  };

  if (isSubmitted) {
    const finalScore = calculateScore();
    return (
      <div className="bg-white dark:bg-zinc-950 p-12 rounded-[40px] border-2 border-zinc-900 dark:border-zinc-100 text-center space-y-8 animate-in zoom-in-95 duration-500">
        <div className="text-8xl font-black text-zinc-900 dark:text-zinc-100">
          {Math.round(finalScore)}<span className="text-3xl opacity-30">/10</span>
        </div>
        <div className="space-y-2">
          <h3 className="text-3xl font-black text-zinc-900 dark:text-zinc-100">QUIZ FINISHED.</h3>
          <p className="text-zinc-500 font-bold">Performance rating calculated.</p>
        </div>
        <button 
          onClick={() => {
            setIsSubmitted(false);
            setCurrentIdx(0);
            setUserAnswers(new Array(quiz.length).fill(null));
            setShowExplanation(new Array(quiz.length).fill(false));
          }}
          className="px-10 py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-black rounded-2xl hover:scale-105 transition-all"
        >
          RETRY
        </button>
      </div>
    );
  }

  const q = quiz[currentIdx];
  const currentAnswer = userAnswers[currentIdx];

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">
          {q.type === 'mc' ? 'Multiple Choice' : 'Free Writing'} — {currentIdx + 1} / {quiz.length}
        </h3>
        <div className="w-32 h-1 bg-zinc-100 dark:bg-zinc-900 rounded-full">
          <div 
            className="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-500" 
            style={{ width: `${((currentIdx + 1) / quiz.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-[32px] border border-zinc-100 dark:border-zinc-800 min-h-[400px] flex flex-col justify-between">
        <div className="space-y-10">
          <p className="text-3xl font-bold text-zinc-900 dark:text-white leading-tight">{q.question}</p>

          {q.type === 'mc' ? (
            <div className="grid grid-cols-1 gap-4">
              {q.options?.map((option, idx) => {
                const isSelected = currentAnswer === idx;
                const isCorrectOption = idx === q.correctAnswerIndex;
                const hasReviewed = showExplanation[currentIdx];
                
                let borderColor = "border-zinc-100 dark:border-zinc-800";
                let textColor = "text-zinc-600 dark:text-zinc-400";
                let bgColor = "bg-transparent";

                if (hasReviewed) {
                  if (isCorrectOption) {
                    borderColor = "border-zinc-900 dark:border-zinc-100";
                    bgColor = "bg-zinc-900 dark:bg-zinc-100";
                    textColor = "text-white dark:text-zinc-900";
                  } else if (isSelected) {
                    borderColor = "border-zinc-300 dark:border-zinc-600";
                    bgColor = "bg-zinc-50 dark:bg-zinc-800";
                  }
                } else if (isSelected) {
                  borderColor = "border-zinc-900 dark:border-zinc-100";
                  textColor = "text-zinc-900 dark:text-zinc-100";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleMCAnswer(idx)}
                    className={`p-6 text-left rounded-2xl border-2 font-bold transition-all ${borderColor} ${bgColor} ${textColor}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          ) : (
            <textarea
              value={currentAnswer as string || ''}
              onChange={handleSAAnswer}
              placeholder="Your answer..."
              className="w-full h-40 p-6 rounded-2xl border-2 border-zinc-100 dark:border-zinc-800 bg-transparent focus:border-zinc-900 dark:focus:border-zinc-100 focus:ring-0 text-xl text-zinc-900 dark:text-white"
            />
          )}
        </div>

        {showExplanation[currentIdx] && (
          <div className="mt-12 p-8 bg-zinc-50 dark:bg-zinc-950 rounded-3xl border border-zinc-100 dark:border-zinc-900 animate-in slide-in-from-top-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-4">Feedback</h4>
            {q.type === 'sa' && (
              <div className="mb-4">
                <span className="text-xs font-black text-zinc-900 dark:text-zinc-100 uppercase">Correct Concept</span>
                <p className="text-zinc-800 dark:text-zinc-200 font-medium italic mt-1">"{q.modelAnswer}"</p>
              </div>
            )}
            <p className="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">{q.explanation}</p>
          </div>
        )}

        <div className="mt-12 flex justify-between items-center">
          <button
            onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
            disabled={currentIdx === 0}
            className="text-xs font-black uppercase tracking-widest text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors disabled:opacity-0"
          >
            Previous
          </button>
          
          <div className="flex gap-4">
            {!showExplanation[currentIdx] && q.type === 'sa' && (
              <button
                onClick={() => {
                  const newExplanations = [...showExplanation];
                  newExplanations[currentIdx] = true;
                  setShowExplanation(newExplanations);
                }}
                className="px-8 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-black rounded-xl"
              >
                CHECK
              </button>
            )}
            
            {currentIdx < quiz.length - 1 ? (
              <button
                onClick={() => setCurrentIdx(prev => prev + 1)}
                className="px-8 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-black rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
              >
                NEXT
              </button>
            ) : (
              <button
                onClick={() => setIsSubmitted(true)}
                className="px-8 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-black rounded-xl"
              >
                FINISH
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizModule;
