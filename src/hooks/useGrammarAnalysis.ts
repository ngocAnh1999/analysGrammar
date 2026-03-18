import { useState } from 'react';
import type { ParsedSentenceAnalysis } from '../types/grammar';
import { splitIntoSentences } from '../utils/sentenceSplitter';
import { createBatches } from '../utils/batcher';
import { analyzeGrammarWithRetry } from '../services/openai';

export function useGrammarAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<ParsedSentenceAnalysis[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);

  const analyzeText = async (text: string, apiKey: string) => {
    if (!text.trim()) {
      setError('Please enter some text to analyze.');
      return;
    }

    if (!apiKey) {
      setError('API Key is missing. Please provide your OpenAI API Key.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setResults(null);

    try {
      // 1. Split text into sentences
      // We prepend an index to each sentence later to ensure we can uniquely
      // identify them even if the user repeats the exact same sentence.
      const rawSentences = splitIntoSentences(text);
      if (rawSentences.length === 0) {
        throw new Error('Could not find any English sentences in the provided text.');
      }

      // 2. Create batches of max 3 sentences each (or ~800 chars)
      const batches = createBatches(rawSentences, 3, 800);
      setProgress({ current: 0, total: batches.length });
      
      const allResults: ParsedSentenceAnalysis[] = [];
      let globalSentenceIndex = 0;

      // 3. Process batches sequentially to be gentle on rate limits
      // or we can process them in parallel with Promise.all if we prefer speed.
      // Doing it sequentially here for simplicity and to show progress properly.
      for (let i = 0; i < batches.length; i++) {
        const batch = batches[i];
        const batchText = batch.join('\n');
        
        try {
          const batchResults = await analyzeGrammarWithRetry(batchText, apiKey);
          
          // Add unique IDs to the results to use as React keys and for matching
          const parsedWithIds = batchResults.map((result) => ({
            ...result,
            id: `sentence-${globalSentenceIndex++}-${Date.now()}`
          }));

          allResults.push(...parsedWithIds);
          setProgress({ current: i + 1, total: batches.length });
        } catch (batchError) {
          console.error(`Error processing batch ${i}:`, batchError);
          // If a batch fails, we might want to fail the whole process or just continue.
          // For now, we will fail the whole process to avoid partial weird results.
          throw batchError;
        }
      }

      setResults(allResults);
    } catch (err: any) {
      if (err.message === 'UNAUTHORIZED') {
         setError('UNAUTHORIZED');
      } else {
         setError(err.message || 'An error occurred during analysis.');
      }
    } finally {
      setIsAnalyzing(false);
      setProgress(null);
    }
  };

  const clearResults = () => {
    setResults(null);
    setError(null);
  };

  return {
    isAnalyzing,
    results,
    error,
    progress,
    analyzeText,
    clearResults
  };
}
