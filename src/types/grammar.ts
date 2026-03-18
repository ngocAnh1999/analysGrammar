export type HighlightType =
  | 'tense_marker'
  | 'connector'
  | 'key_phrase'
  | 'subject'
  | 'verb'
  | 'object'
  | 'complement'
  | 'modifier';

export interface Highlight {
  text: string;
  type: HighlightType;
  explanation: string;
}

export interface SentenceAnalysis {
  sentence: string;
  translation: string;
  tense: string;
  tense_usage: string;
  structure: string;
  highlights: Highlight[];
}

// Extends Analysis with tracking info
export interface ParsedSentenceAnalysis extends SentenceAnalysis {
  id: string; // unique idea for the sentence
}

export interface AnalysisResponse {
  results: ParsedSentenceAnalysis[];
  error?: string;
}
