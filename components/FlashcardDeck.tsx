
import React, { useState } from 'react';
import { Flashcard } from '../types';

interface FlashcardDeckProps {
  cards: Flashcard[];
}

const FlashcardDeck: React.FC<FlashcardDeckProps> = ({ cards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    }, 150);
  };

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Flashcards</h3>
        <span className="text-xs font-bold text-zinc-500">
          {currentIndex + 1} / {cards.length}
        </span>
      </div>

      <div 
        className="relative perspective-1000 h-[350px] cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`w-full h-full transition-all duration-500 preserve-3d relative ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-white dark:bg-zinc-900 rounded-[32px] border-2 border-zinc-100 dark:border-zinc-800 flex flex-col items-center justify-center p-12 text-center shadow-sm">
            <h4 className="text-2xl md:text-3xl font-extrabold text-zinc-900 dark:text-white leading-tight">
              {cards[currentIndex].question}
            </h4>
            <p className="mt-8 text-zinc-400 text-xs font-bold uppercase tracking-widest">Flip</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden [transform:rotateY(180deg)] bg-zinc-900 dark:bg-white rounded-[32px] flex flex-col items-center justify-center p-12 text-center text-white dark:text-zinc-950 shadow-xl">
            <p className="text-2xl font-medium leading-relaxed">
              {cards[currentIndex].answer}
            </p>
            <p className="mt-8 text-zinc-500 text-xs font-bold uppercase tracking-widest">Flip Back</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center gap-12">
        <button 
          onClick={(e) => { e.stopPropagation(); prevCard(); }}
          className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors p-4 font-black"
        >
          PREV
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); nextCard(); }}
          className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors p-4 font-black"
        >
          NEXT
        </button>
      </div>
    </div>
  );
};

export default FlashcardDeck;
