import React, { useState } from 'react';
import { Send, Eraser, Sparkles } from 'lucide-react';
import { SAMPLE_TEXTS } from '../constants';

interface AnalysisInputProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export const AnalysisInput: React.FC<AnalysisInputProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  const handleSampleClick = (sample: string) => {
    setText(sample);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-brand-500" />
          Input Text
        </h2>
        <p className="text-slate-500 mb-6">Enter text, reviews, or comments below to analyze their emotional tone.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <textarea
              className="w-full h-48 p-4 rounded-xl border-2 border-slate-200 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all resize-none text-slate-700 placeholder:text-slate-400 text-lg leading-relaxed outline-none"
              placeholder="Type or paste your text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isLoading}
            />
            <div className="absolute bottom-4 right-4 text-xs font-medium text-slate-400 bg-white/80 px-2 py-1 rounded-md backdrop-blur-sm">
              {text.length} characters
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
             <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto no-scrollbar">
                {SAMPLE_TEXTS.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSampleClick(sample)}
                    className="whitespace-nowrap px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
                  >
                    Sample {idx + 1}
                  </button>
                ))}
             </div>

             <div className="flex gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setText('')}
                  disabled={!text || isLoading}
                  className="px-4 py-3 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-medium"
                >
                  <Eraser className="w-4 h-4" />
                  Clear
                </button>
                <button
                  type="submit"
                  disabled={!text.trim() || isLoading}
                  className="flex-1 sm:flex-none px-8 py-3 bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-700 hover:to-brand-600 text-white rounded-xl font-semibold shadow-lg shadow-brand-500/30 hover:shadow-brand-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all flex items-center justify-center gap-2 transform active:scale-[0.98]"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Analyze Sentiment
                    </>
                  )}
                </button>
             </div>
          </div>
        </form>
      </div>
    </div>
  );
};