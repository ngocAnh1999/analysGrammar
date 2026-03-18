import { useState, useRef } from 'react';
import { Download, Loader2 } from 'lucide-react';
import type { ParsedSentenceAnalysis, HighlightType } from '../types/grammar';
import { TYPE_LABELS, TYPE_COLORS } from './Legend';
// We use a dynamic import for html2pdf in the actual click handler
// to avoid loading the heavy library until needed

interface PdfExportProps {
  results: ParsedSentenceAnalysis[];
  disabled: boolean;
}

export function PdfExport({ results, disabled }: PdfExportProps) {
  const [isExporting, setIsExporting] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const handleExport = async () => {
    if (!printRef.current || results.length === 0) return;
    
    setIsExporting(true);
    try {
      // Dynamically import html2pdf
      const html2pdf = (await import('html2pdf.js')).default;
      
      const element = printRef.current;
      const opt: any = {
        margin:       [15, 15, 15, 15],
        filename:     `grammar-analysis-${new Date().toISOString().split('T')[0]}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      // Ensure the element is visible before generating
      element.style.display = 'block';
      await html2pdf().set(opt).from(element).save();
      // Hide it again
      element.style.display = 'none';
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  // Helper to render the inline highlighted sentence for PDF
  const renderPdfSentence = (analysis: ParsedSentenceAnalysis) => {
    const { sentence, highlights } = analysis;
    
    if (!highlights || highlights.length === 0) {
      return <span>{sentence}</span>;
    }

    const sortedHighlights = [...highlights].sort((a, b) => b.text.length - a.text.length);
    let segments: Array<string | any> = [sentence];

    for (const highlight of sortedHighlights) {
      const newSegments: Array<string | any> = [];
      for (const segment of segments) {
        if (typeof segment === 'string') {
          const parts = segment.split(highlight.text);
          for (let i = 0; i < parts.length; i++) {
            if (parts[i]) newSegments.push(parts[i]);
            if (i < parts.length - 1) newSegments.push(highlight);
          }
        } else {
          newSegments.push(segment);
        }
      }
      segments = newSegments;
    }

    return (
      <div className="mb-4">
        <div className="text-lg leading-relaxed font-medium text-slate-800">
          {segments.map((segment, index) => {
            if (typeof segment === 'string') {
               return <span key={index}>{segment}</span>;
            } else {
               const colorClass = TYPE_COLORS[segment.type as HighlightType] || 'bg-slate-200';
               // Simplify background color for PDF (Tailwind classes might need to explicitly output colors for print)
               // But html2canvas captures screen rendering well enough usually.
               return (
                 <span key={index} className={`px-1 mx-0.5 rounded border-b ${colorClass}`}>
                   {segment.text}
                 </span>
               );
            }
          })}
        </div>
        <div className="text-sm italic text-slate-500 mt-1">
          {analysis.translation}
        </div>
      </div>
    );
  };

  return (
    <>
      <button
        onClick={handleExport}
        disabled={disabled || isExporting}
        className="btn btn-outline flex items-center bg-white"
        title="Export to PDF"
      >
        {isExporting ? (
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
        ) : (
          <Download className="w-4 h-4 mr-2" />
        )}
        Export PDF
      </button>

      {/* Hidden print template */}
      <div className="overflow-hidden h-0 w-0 absolute top-0 -left-[9999px]">
        <div 
          ref={printRef} 
          className="bg-white p-8 w-[800px] text-slate-900" 
          style={{ display: 'none' }}
        >
          <div className="border-b-2 border-slate-200 pb-4 mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Grammar Analysis Report</h1>
            <p className="text-slate-500 mt-2">Generated on {new Date().toLocaleDateString()}</p>
          </div>

          <div className="space-y-12">
            {results.map((analysis) => (
              <div key={analysis.id} className="pdf-block avoid-break-inside">
                {renderPdfSentence(analysis)}
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-slate-50 p-3 flex flex-col border border-slate-200">
                    <span className="text-xs font-bold text-slate-500 uppercase mb-1">Tense</span>
                    <span className="text-sm font-semibold text-slate-800">{analysis.tense}</span>
                    <span className="text-xs text-slate-600 mt-1">{analysis.tense_usage}</span>
                  </div>
                  <div className="bg-slate-50 p-3 flex flex-col border border-slate-200">
                    <span className="text-xs font-bold text-slate-500 uppercase mb-1">Structure</span>
                    <span className="text-sm text-slate-800">{analysis.structure}</span>
                  </div>
                </div>

                {analysis.highlights.length > 0 && (
                  <table className="w-full text-sm border-collapse border border-slate-200 mt-4">
                    <thead>
                      <tr className="bg-slate-100">
                         <th className="border border-slate-200 p-2 text-left w-1/4">Highlight</th>
                         <th className="border border-slate-200 p-2 text-left w-1/4">Type</th>
                         <th className="border border-slate-200 p-2 text-left w-1/2">Explanation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.highlights.map((h, i) => (
                        <tr key={i}>
                          <td className="border border-slate-200 p-2 font-medium">{h.text}</td>
                          <td className="border border-slate-200 p-2 text-slate-600">{TYPE_LABELS[h.type]}</td>
                          <td className="border border-slate-200 p-2 text-slate-700">{h.explanation}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                
                <div className="border-b border-slate-200 mt-8"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
