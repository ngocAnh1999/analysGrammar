import type { ParsedSentenceAnalysis, Highlight } from '../types/grammar';
import { HighlightSpan } from './HighlightSpan';

interface AnalysisResultProps {
  results: ParsedSentenceAnalysis[];
  onHoverStart: (text: string, element: HTMLElement) => void;
  onHoverEnd: () => void;
  onSentenceClick: (sentence: ParsedSentenceAnalysis) => void;
}

export function AnalysisResult({ 
  results, 
  onHoverStart, 
  onHoverEnd,
  onSentenceClick
}: AnalysisResultProps) {
  
  if (!results || results.length === 0) return null;

  // Render a single sentence, breaking it down into highlighted and normal segments
  const renderSentence = (analysis: ParsedSentenceAnalysis) => {
    const { sentence, highlights } = analysis;
    
    // Sort highlights by length descending first, to prefer matching longer phrases
    // If there's an exact position, that would be better, but with only exact text match,
    // we need to be careful with overlapping elements. For this MVP, we use simple string split.
    // 
    // A robust way: Build a regex from all highlight texts, capturing them.
    
    if (!highlights || highlights.length === 0) {
      return (
        <span 
          key={analysis.id} 
          className="mr-1 cursor-pointer hover:bg-slate-100 rounded transition-colors"
          onClick={() => onSentenceClick(analysis)}
        >
          {sentence}
        </span>
      );
    }

    // Sort highlights to match longer phrases first
    const sortedHighlights = [...highlights].sort((a, b) => b.text.length - a.text.length);
    
    // Create an array of text segments (strings) and highlight objects
    // We will progressively replace text with objects
    let segments: Array<string | Highlight> = [sentence];

    for (const highlight of sortedHighlights) {
      const newSegments: Array<string | Highlight> = [];
      
      for (const segment of segments) {
        if (typeof segment === 'string') {
          // Split the string segment by the highlight text
          const parts = segment.split(highlight.text);
          
          for (let i = 0; i < parts.length; i++) {
            if (parts[i]) {
              newSegments.push(parts[i]);
            }
            // Add the highlight object between the parts
            if (i < parts.length - 1) {
              newSegments.push(highlight);
            }
          }
        } else {
          // It's already a matched highlight object, keep it
          newSegments.push(segment);
        }
      }
      segments = newSegments;
    }

    return (
      <span 
        key={analysis.id} 
        className="mr-2 leading-loose text-lg text-slate-800"
      >
        {segments.map((segment, index) => {
          if (typeof segment === 'string') {
            return (
              <span 
                key={`${index}`} 
                className="cursor-pointer transition-colors"
                onClick={() => onSentenceClick(analysis)}
              >
                {segment}
              </span>
            );
          } else {
            return (
              <HighlightSpan 
                key={`${index}-${segment.type}`}
                segmentText={segment.text}
                highlights={[segment]}
                onHoverStart={onHoverStart}
                onHoverEnd={onHoverEnd}
                onClick={() => onSentenceClick(analysis)}
              />
            );
          }
        })}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
      <div className="p-6 sm:p-8">
        <div className="prose max-w-none">
          {results.map(renderSentence)}
        </div>
      </div>
    </div>
  );
}
