import React, { useState } from 'react';
import { Send, Loader2, RefreshCw } from 'lucide-react';

interface TextInputProps {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
  progress?: { current: number; total: number } | null;
}

export function TextInput({ onAnalyze, isAnalyzing, progress }: TextInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isAnalyzing) return;
    onAnalyze(text.trim());
  };

  const handleClear = () => {
    setText('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8 transition-shadow hover:shadow-md">
      <form onSubmit={handleSubmit}>
        <div className="p-4 sm:p-6">
          <label htmlFor="text-input" className="block text-sm font-semibold text-slate-900 mb-2 flex items-center justify-between">
            <span>Enter English Text</span>
            <span className="text-xs font-normal text-slate-500 bg-slate-100 px-2 py-1 rounded-full">{text.length} characters</span>
          </label>
          <textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isAnalyzing}
            placeholder="Paste your English paragraph here. The AI will analyze the grammar, tenses, and sentence structures..."
            className="w-full min-h-[160px] p-4 text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y transition-colors disabled:opacity-70 disabled:bg-slate-100"
          />
        </div>
        
        <div className="bg-slate-50 border-t border-slate-200 px-4 py-3 sm:px-6 flex items-center justify-between">
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={handleClear}
              disabled={isAnalyzing || !text.trim()}
              className="btn btn-ghost text-slate-600 hover:bg-slate-200 focus:bg-slate-200"
              aria-label="Clear text"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Clear
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            {isAnalyzing && progress && (
              <span className="text-sm font-medium text-blue-600 hidden sm:inline-block animate-pulse">
                Analyzing batch {progress.current} of {progress.total}...
              </span>
            )}
            
            <button
              type="submit"
              disabled={!text.trim() || isAnalyzing}
              className="btn btn-primary relative group overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-blue-500 group-hover:bg-blue-600 transition-colors -z-10"></div>
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                  Analyze Grammar
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
