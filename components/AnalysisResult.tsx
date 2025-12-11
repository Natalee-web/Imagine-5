import React from 'react';
import { SentimentAnalysisResult } from '../types';
import { SENTIMENT_COLORS } from '../constants';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { 
  ArrowLeft, BrainCircuit, MessageSquareQuote, Target, ThumbsUp, ThumbsDown, Minus, Lightbulb 
} from 'lucide-react';

interface AnalysisResultProps {
  result: SentimentAnalysisResult;
  onReset: () => void;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result, onReset }) => {
  const sentimentColor = SENTIMENT_COLORS[result.sentiment];

  const SentimentIcon = () => {
    switch(result.sentiment) {
      case 'Positive': return <ThumbsUp className="w-8 h-8 text-green-600" />;
      case 'Negative': return <ThumbsDown className="w-8 h-8 text-red-600" />;
      default: return <Minus className="w-8 h-8 text-slate-600" />;
    }
  };

  // Sort emotions by score for better visualization in Bar Chart
  const sortedEmotions = [...result.emotions].sort((a, b) => b.score - a.score);

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-fade-in pb-12">
      <button 
        onClick={onReset}
        className="flex items-center gap-2 text-slate-500 hover:text-brand-600 font-medium transition-colors group mb-4"
      >
        <div className="p-2 rounded-full bg-white shadow-sm border border-slate-200 group-hover:border-brand-200 group-hover:bg-brand-50 transition-all">
            <ArrowLeft className="w-4 h-4" />
        </div>
        Back to Input
      </button>

      {/* Top High-Level Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Overall Sentiment Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: sentimentColor }}></div>
          <div className="p-4 rounded-full bg-slate-50 mb-4">
            <SentimentIcon />
          </div>
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Overall Sentiment</h3>
          <div className="text-3xl font-bold text-slate-800 mb-2">{result.sentiment}</div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md text-xs font-bold text-white" style={{ backgroundColor: sentimentColor }}>
              {result.score > 0 ? '+' : ''}{result.score} Score
            </span>
          </div>
        </div>

        {/* Confidence Score Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 flex flex-col items-center justify-center text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-brand-500"></div>
           <div className="p-4 rounded-full bg-brand-50 mb-4">
            <Target className="w-8 h-8 text-brand-600" />
          </div>
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">AI Confidence</h3>
          <div className="text-3xl font-bold text-slate-800 mb-2">{result.confidence}%</div>
          <div className="w-full max-w-[120px] h-2 bg-slate-100 rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-brand-500 rounded-full" style={{ width: `${result.confidence}%` }}></div>
          </div>
        </div>

        {/* Keyword Count Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 flex flex-col items-center justify-center text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-purple-500"></div>
           <div className="p-4 rounded-full bg-purple-50 mb-4">
            <BrainCircuit className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Key Entities</h3>
          <div className="text-3xl font-bold text-slate-800 mb-2">{result.keywords.length}</div>
           <p className="text-xs text-slate-400">Identified in text</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emotion Distribution Chart */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            Emotion Intensity
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sortedEmotions} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <RechartsTooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={24}>
                  {sortedEmotions.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score > 50 ? '#0ea5e9' : '#94a3b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart for Overview */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Emotional Profile</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={result.emotions}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                        name="Intensity"
                        dataKey="score"
                        stroke="#8b5cf6"
                        strokeWidth={3}
                        fill="#8b5cf6"
                        fillOpacity={0.3}
                    />
                    <RechartsTooltip />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>

      {/* Summary and Keywords */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <MessageSquareQuote className="w-5 h-5 text-brand-500" />
                    AI Summary
                </h3>
                <p className="text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                    {result.summary}
                </p>
            </div>

            {result.constructiveFeedback && (
                 <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg border border-amber-100 p-6">
                    <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-amber-600" />
                        Constructive Feedback
                    </h3>
                    <p className="text-amber-900/80 leading-relaxed">
                        {result.constructiveFeedback}
                    </p>
                </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 h-fit">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Key Phrases</h3>
              <div className="flex flex-wrap gap-2">
                  {result.keywords.map((keyword, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors cursor-default">
                          {keyword}
                      </span>
                  ))}
                  {result.keywords.length === 0 && (
                      <span className="text-slate-400 text-sm italic">No specific keywords detected.</span>
                  )}
              </div>
          </div>
      </div>
    </div>
  );
};