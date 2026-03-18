import React from 'react';
import { KeyRound, Sparkles } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  hasToken: boolean;
  onOpenTokenModal: () => void;
  onRemoveToken: () => void;
}

export function Layout({ children, hasToken, onOpenTokenModal, onRemoveToken }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">AnalysGrammar</h1>
          </div>
          
          <div>
            {hasToken ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-green-600 flex items-center bg-green-50 px-2 py-1 rounded-md border border-green-200">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                  API Connected
                </span>
                <button 
                  onClick={onRemoveToken}
                  className="text-sm text-slate-500 hover:text-rose-600 transition-colors"
                >
                  Remove Key
                </button>
              </div>
            ) : (
              <button 
                onClick={onOpenTokenModal}
                className="btn btn-outline text-sm flex items-center space-x-2"
              >
                <KeyRound className="w-4 h-4" />
                <span>Add API Key</span>
              </button>
            )}
          </div>
        </div>
      </header>
      
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col">
        {children}
      </main>
      
      <footer className="border-t border-slate-200 bg-white py-6 mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500">
          <p>Powered by OpenAI GPT. Client-side only — your key is never saved to any database.</p>
        </div>
      </footer>
    </div>
  );
}
