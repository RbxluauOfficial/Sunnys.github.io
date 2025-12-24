
import React, { useState, useCallback, useEffect } from 'react';
import { AppState, LessonAnalysis, ImageFile } from './types';
import { analyzeLesson } from './services/geminiService';
import Header from './components/Header';
import InputSection from './components/InputSection';
import Dashboard from './components/Dashboard';
import LoadingScreen from './components/LoadingScreen';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('input');
  const [analysis, setAnalysis] = useState<LessonAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleProcess = useCallback(async (text: string, images: ImageFile[], funMode: boolean) => {
    setState('analyzing');
    setError(null);
    try {
      const result = await analyzeLesson(text, images, funMode);
      setAnalysis(result);
      setState('dashboard');
    } catch (err) {
      console.error(err);
      setError("Analysis failed. Please try again with clearer text.");
      setState('input');
    }
  }, []);

  const handleReset = () => {
    setState('input');
    setAnalysis(null);
    setError(null);
  };

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen pb-12 transition-colors duration-300 bg-white dark:bg-zinc-950">
      <Header onReset={handleReset} toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      
      <main className="max-w-6xl mx-auto px-4 mt-8">
        {error && (
          <div className="mb-6 p-4 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-xl flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        {state === 'input' && (
          <InputSection onProcess={handleProcess} />
        )}

        {state === 'analyzing' && (
          <LoadingScreen />
        )}

        {state === 'dashboard' && analysis && (
          <Dashboard analysis={analysis} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default App;
