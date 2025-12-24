
import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-in fade-in duration-700">
      <div className="w-16 h-16 border-4 border-zinc-100 dark:border-zinc-900 border-t-zinc-900 dark:border-t-zinc-100 rounded-full animate-spin"></div>
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter">
          Analyzing.
        </h3>
        <p className="text-zinc-500 dark:text-zinc-400 font-bold text-sm tracking-widest uppercase">
          Strict analysis in progress
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
