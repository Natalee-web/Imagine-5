import React, { useState } from 'react';
import { AnalysisInput } from './components/AnalysisInput';
import { AnalysisResult } from './components/AnalysisResult';
import { AnalysisState, ViewMode } from './types';
import { analyzeSentiment } from './services/geminiService';
import { Brain, Github } from 'lucide-react';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.INPUT);
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    result: null,
  });

  const handleAnalyze = async (text: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const result = await analyzeSentiment(text);
      setState({
        isLoading: false,
        error: null,
        result
      });
      setViewMode(ViewMode.RESULT);
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : "An unexpected error occurred."
      }));
    }
  };

  const handleReset = () => {
    setViewMode(ViewMode.INPUT);
    setState({ isLoading: false, error: null, result: null });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white shadow-brand-500/20 shadow-lg">
                <Brain className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600">
              Imagine 5
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
                <Github className="w-5 h-5" />
             </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {state.error && (
          <div className="max-w-4xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-center gap-3 animate-pulse">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {state.error}
          </div>
        )}

        {viewMode === ViewMode.INPUT && (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="text-center mb-10 space-y-2 max-w-2xl">
               <h2 className="text-4xl md:text-5xl font-bold text-slate-800 tracking-tight">
                 Understand the <span className="text-brand-600">emotion</span> behind the words.
               </h2>
               <p className="text-lg text-slate-500">
                 Powered by advanced AI to detect sentiment, extract entities, and visualize emotional tones in seconds.
               </p>
            </div>
            <AnalysisInput onAnalyze={handleAnalyze} isLoading={state.isLoading} />
          </div>
        )}

        {viewMode === ViewMode.RESULT && state.result && (
          <AnalysisResult result={state.result} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Imagine 5 AI. Powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;