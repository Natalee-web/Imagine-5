export interface Emotion {
  name: string;
  score: number; // 0 to 100
}

export interface SentimentAnalysisResult {
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  score: number; // -100 to 100
  confidence: number; // 0 to 100
  emotions: Emotion[];
  keywords: string[];
  summary: string;
  constructiveFeedback?: string;
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  result: SentimentAnalysisResult | null;
}

export enum ViewMode {
  INPUT = 'INPUT',
  RESULT = 'RESULT'
}