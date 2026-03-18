import type { Highlight } from '../types/grammar';
import { TYPE_COLORS } from './Legend';

interface HighlightSpanProps {
  segmentText: string;
  highlights: Highlight[];
  onHoverStart: (text: string, element: HTMLElement) => void;
  onHoverEnd: () => void;
  onClick: () => void;
}

export function HighlightSpan({ 
  segmentText, 
  highlights, 
  onHoverStart, 
  onHoverEnd,
  onClick
}: HighlightSpanProps) {
  
  // Find if this text segment is a highlight
  // We match by text exactness here since the parent already split the text properly
  const matchedHighlight = highlights.find(h => h.text === segmentText);

  if (!matchedHighlight) {
    return <span>{segmentText}</span>;
  }

  const { type, explanation } = matchedHighlight;
  const colorClass = TYPE_COLORS[type] || 'bg-slate-200 text-slate-800';

  return (
    <span
      className={`inline-block px-1 mx-0.5 rounded cursor-pointer transition-colors border-b ${colorClass} hover:ring-2 hover:ring-offset-1`}
      onMouseEnter={(e) => onHoverStart(explanation, e.currentTarget)}
      onMouseLeave={onHoverEnd}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {segmentText}
    </span>
  );
}
