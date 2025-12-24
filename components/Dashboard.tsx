
import React, { useState } from 'react';
import { LessonAnalysis } from '../types';
import FlashcardDeck from './FlashcardDeck';
import QuizModule from './QuizModule';

interface DashboardProps {
  analysis: LessonAnalysis;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ analysis, onReset }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'cards' | 'quiz'>('overview');

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-8 animate-in fade-in duration-500">
      <header className="space-y-4 px-4">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-zinc-900 dark:text-zinc-100 leading-[1.05]">
          {analysis.title}
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {(['overview', 'cards', 'quiz'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2.5 rounded-full font-bold text-sm border-2 transition-all whitespace-nowrap ${
                activeTab === tab 
                  ? 'bg-zinc-900 dark:bg-zinc-100 border-zinc-900 dark:border-zinc-100 text-white dark:text-zinc-900 shadow-2xl' 
                  : 'bg-transparent border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:border-zinc-400'
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <div className="min-h-[600px] px-4">
        {activeTab === 'overview' && (
          <div className="space-y-20 animate-in slide-in-from-bottom-4 duration-500">
            {/* High Level Essence */}
            <section className="space-y-4">
              <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400">Core Summary</h3>
              <p className="text-2xl md:text-3xl font-semibold text-zinc-800 dark:text-zinc-200 leading-snug max-w-4xl">
                {analysis.summary}
              </p>
            </section>

            {/* Comprehensive Matrix - Exhaustive Analysis */}
            <section className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400">Learning Matrix (Exhaustive Analysis)</h3>
                <span className="text-xs font-bold text-zinc-300 dark:text-zinc-700">Detailed View</span>
              </div>
              <div className="overflow-x-auto rounded-[40px] border border-zinc-100 dark:border-zinc-900 bg-white dark:bg-zinc-900/40 shadow-sm">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-900/80">
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800">Topic</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800">Explanation</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-zinc-400 border-b border-zinc-100 dark:border-zinc-800">Micro-Detail from Source</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50 dark:divide-zinc-800/50">
                    {analysis.tabularAnalysis.map((row, idx) => (
                      <tr key={idx} className="group hover:bg-zinc-50 dark:hover:bg-zinc-900/60 transition-colors">
                        <td className="px-8 py-6 font-black text-zinc-900 dark:text-zinc-100 text-sm">{row.concept}</td>
                        <td className="px-8 py-6 text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">{row.explanation}</td>
                        <td className="px-8 py-6 text-sm italic text-zinc-500 font-medium">{row.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Chapters of Knowledge */}
            <section className="space-y-12">
              <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400">Deep Dive Chapters</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
                {analysis.detailedBreakdown.map((group, idx) => (
                  <div key={idx} className="space-y-4 group">
                    <div className="flex items-baseline gap-4">
                      <span className="text-[10px] font-black text-zinc-300 dark:text-zinc-800 tracking-widest">CH. {idx + 1}</span>
                      <h4 className="text-xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
                        {group.sectionTitle}
                      </h4>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg font-medium border-l-2 border-zinc-100 dark:border-zinc-800 pl-6 group-hover:border-zinc-900 dark:group-hover:border-zinc-100 transition-colors">
                      {group.sectionContent}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Analogy & Extra Micro-Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-zinc-100 dark:border-zinc-900">
              <section className="md:col-span-2 space-y-8">
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400">Analogy for Quick Recall</h3>
                <div className="bg-zinc-900 dark:bg-zinc-100 p-12 rounded-[56px] text-zinc-100 dark:text-zinc-900 shadow-2xl relative overflow-hidden">
                  <p className="text-3xl font-bold leading-[1.2] italic relative z-10">
                    "{analysis.simplifiedExplanation}"
                  </p>
                  <div className="absolute -bottom-8 -right-8 opacity-5">
                    <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400">Important Keynotes</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {analysis.keyPoints.map((point, i) => (
                      <div key={i} className="p-5 border border-zinc-100 dark:border-zinc-900 rounded-3xl flex gap-4 items-center">
                        <div className="w-2 h-2 rounded-full bg-zinc-900 dark:bg-zinc-100" />
                        <span className="text-zinc-600 dark:text-zinc-400 font-bold text-sm">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <aside className="space-y-8 bg-zinc-50 dark:bg-zinc-900/30 p-10 rounded-[56px] border border-zinc-100 dark:border-zinc-900">
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-zinc-400">Micro Fun Facts</h3>
                <div className="space-y-6">
                  {analysis.funFacts.map((fact, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="text-[10px] font-black text-zinc-300">FACT 0{idx+1}</div>
                      <p className="text-zinc-700 dark:text-zinc-300 font-bold leading-relaxed">{fact}</p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        )}

        {activeTab === 'cards' && <FlashcardDeck cards={analysis.flashcards} />}
        {activeTab === 'quiz' && <QuizModule quiz={analysis.quiz} />}
      </div>
    </div>
  );
};

export default Dashboard;
