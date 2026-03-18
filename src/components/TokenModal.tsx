import React, { useState } from 'react';
import { KeyRound, Shield, AlertCircle } from 'lucide-react';

interface TokenModalProps {
  isOpen: boolean;
  onSave: (token: string) => void;
  onClose?: () => void;
}

export function TokenModal({ isOpen, onSave, onClose }: TokenModalProps) {
  const [tokenInput, setTokenInput] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenInput.trim() || !tokenInput.startsWith('sk-')) {
      setError('Please enter a valid OpenAI API key starting with "sk-"');
      return;
    }
    setError('');
    onSave(tokenInput.trim());
    setTokenInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        <div className="p-6">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 text-blue-600 rounded-full mb-4">
            <KeyRound className="w-6 h-6" />
          </div>
          
          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Enter OpenAI API Key
          </h2>
          <p className="text-slate-500 text-sm mb-6">
            To analyze grammar, please provide your OpenAI API key. 
            Your key is safely stored in your browser's LocalStorage and is never saved to any database.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label htmlFor="apiKey" className="block text-sm font-medium text-slate-700 mb-1">
                  API Key
                </label>
                <input
                  id="apiKey"
                  type="password"
                  value={tokenInput}
                  onChange={(e) => {
                    setTokenInput(e.target.value);
                    if (error) setError('');
                  }}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors ${
                    error ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-200' : 'border-slate-300 focus:border-blue-500'
                  }`}
                  placeholder="sk-..."
                  autoFocus
                />
                {error && (
                  <p className="mt-2 text-sm text-rose-600 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1 inline" />
                    {error}
                  </p>
                )}
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-start space-x-3">
                <Shield className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-500 leading-relaxed">
                  Only the <code>gpt-4o-mini</code> model is used, which is very cheap. Data only travels directly from your computer to OpenAI.
                </p>
              </div>

              <div className="flex space-x-3 pt-2">
                {onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 btn btn-ghost"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 btn btn-primary"
                >
                  Save Key & Continue
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
