import type { ParsedSentenceAnalysis } from '../types/grammar';
import { TYPE_LABELS, TYPE_COLORS } from './Legend';
import { X, BookOpen, Layers } from 'lucide-react';

interface DetailPanelProps {
  analysis: ParsedSentenceAnalysis | null;
  onClose: () => void;
}

export function DetailPanel({ analysis, onClose }: DetailPanelProps) {
  if (!analysis) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white shadow-2xl border-l border-slate-200 z-40 transform transition-transform duration-300 flex flex-col h-screen">
      <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50">
        <h2 className="text-lg font-bold text-slate-800 flex items-center">
          <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
          Sentence Details
        </h2>
        <button 
          onClick={onClose}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-full transition-colors"
          aria-label="Close panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        <div>
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Original Sentence</h3>
          <div className="bg-slate-50 border border-slate-100 rounded-xl overflow-hidden">
            <p className="text-slate-800 font-medium text-lg leading-relaxed p-4 border-b border-slate-100">
              {analysis.sentence}
            </p>
            <p className="text-slate-600 font-medium text-sm leading-relaxed bg-slate-100/50 p-3 italic">
              {analysis.translation}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100">
            <h3 className="text-sm font-semibold text-blue-900 mb-1 flex items-center">
              <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
              Tense
            </h3>
            <p className="text-blue-800 font-medium">{analysis.tense}</p>
            <p className="text-xs text-blue-700/80 mt-1">{analysis.tense_usage}</p>
          </div>

          <div className="bg-purple-50/50 rounded-xl p-4 border border-purple-100">
            <h3 className="text-sm font-semibold text-purple-900 mb-1 flex items-center">
              <Layers className="w-4 h-4 mr-2 text-purple-600" />
              Structure
            </h3>
            <p className="text-purple-800 text-sm leading-relaxed">{analysis.structure}</p>
          </div>
        </div>

        {analysis.highlights.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 border-b border-slate-100 pb-2">Identified Elements</h3>
            <ul className="space-y-3">
              {analysis.highlights.map((item, index) => {
                const colorClass = TYPE_COLORS[item.type] || 'bg-slate-100 border-slate-200 text-slate-800';
                return (
                  <li key={index} className="flex flex-col space-y-1">
                    <div className="flex items-center space-x-2">
                       <span className={`px-2 py-0.5 rounded text-xs font-medium border ${colorClass}`}>
                          {item.text}
                       </span>
                       <span className="text-xs font-semibold text-slate-400">{TYPE_LABELS[item.type]}</span>
                    </div>
                    <p className="text-sm text-slate-600 pl-1 border-l-2 border-slate-200 ml-1">
                      {item.explanation}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
