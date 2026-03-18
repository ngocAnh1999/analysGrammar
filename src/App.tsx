import { useState } from 'react';
import { Layout } from './components/Layout';
import { TokenModal } from './components/TokenModal';
import { TextInput } from './components/TextInput';
import { AnalysisResult } from './components/AnalysisResult';
import { DetailPanel } from './components/DetailPanel';
import { Legend } from './components/Legend';
import { Tooltip } from './components/Tooltip';
import { PdfExport } from './components/PdfExport';
import { useOpenAIToken } from './hooks/useOpenAIToken';
import { useGrammarAnalysis } from './hooks/useGrammarAnalysis';
import { useTooltip } from './hooks/useTooltip';
import type { ParsedSentenceAnalysis } from './types/grammar';

export default function App() {
  const { token, saveToken, removeToken, isModalOpen, setIsModalOpen } = useOpenAIToken();
  const { isAnalyzing, results, error, progress, analyzeText, clearResults } = useGrammarAnalysis();
  const tooltip = useTooltip();
  
  const [selectedSentence, setSelectedSentence] = useState<ParsedSentenceAnalysis | null>(null);

  const handleAnalyze = (text: string) => {
    if (token) {
      analyzeText(text, token);
      setSelectedSentence(null); // Reset selection on new analysis
    } else {
      setIsModalOpen(true);
    }
  };

  const handleRemoveToken = () => {
    removeToken();
    clearResults(); // Optional: clear results when removing token
    setSelectedSentence(null);
  };

  return (
    <Layout 
      hasToken={!!token} 
      onOpenTokenModal={() => setIsModalOpen(true)}
      onRemoveToken={handleRemoveToken}
    >
      <div className="flex flex-col md:flex-row gap-8 relative">
        <div className={`flex-1 transition-all duration-300 ${selectedSentence ? 'md:pr-96' : ''}`}>
          
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl mb-3">
               Supercharge your English grammar
            </h2>
            <p className="text-lg leading-8 text-slate-600">
               Paste any English text below. Our AI will break it down sentence by sentence, identifying tenses, structures, and key grammatical elements.
            </p>
          </div>

          <TextInput 
            onAnalyze={handleAnalyze} 
            isAnalyzing={isAnalyzing} 
            progress={progress} 
          />

          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-xl mb-8 flex items-start">
              <svg className="w-5 h-5 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-semibold">Analysis Failed</h3>
                <p className="mt-1 text-sm">{error}</p>
                {error === 'UNAUTHORIZED' && (
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="mt-2 text-rose-600 font-medium hover:text-rose-800 underline text-sm"
                  >
                    Update API Key
                  </button>
                )}
              </div>
            </div>
          )}

          {results && results.length > 0 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-800">Analysis Results</h3>
                <PdfExport results={results} disabled={isAnalyzing} />
              </div>
              
              <Legend />
              
              <AnalysisResult 
                results={results}
                onHoverStart={tooltip.showTooltip}
                onHoverEnd={tooltip.hideTooltip}
                onSentenceClick={setSelectedSentence}
              />
            </div>
          )}
        </div>
        
        {/* Detail Panel stays on the right side on desktop, acts as bottom sheet/overlay on mobile */}
        {selectedSentence && (
          <DetailPanel 
            analysis={selectedSentence} 
            onClose={() => setSelectedSentence(null)} 
          />
        )}
      </div>

      <TokenModal 
        isOpen={isModalOpen} 
        onSave={saveToken} 
        onClose={token ? () => setIsModalOpen(false) : undefined} 
      />
      
      <Tooltip 
        isVisible={tooltip.isVisible} 
        content={tooltip.content} 
        position={tooltip.position} 
      />
    </Layout>
  );
}
