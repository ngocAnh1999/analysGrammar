import type { HighlightType } from '../types/grammar';

export const TYPE_COLORS: Record<HighlightType, string> = {
  tense_marker: 'bg-amber-200/60 text-amber-900 border-amber-300',
  verb: 'bg-blue-200/60 text-blue-900 border-blue-300',
  subject: 'bg-green-200/60 text-green-900 border-green-300',
  object: 'bg-purple-200/60 text-purple-900 border-purple-300',
  connector: 'bg-rose-200/60 text-rose-900 border-rose-300',
  key_phrase: 'bg-cyan-200/60 text-cyan-900 border-cyan-300',
  complement: 'bg-orange-200/60 text-orange-900 border-orange-300',
  modifier: 'bg-teal-200/60 text-teal-900 border-teal-300',
};

export const TYPE_LABELS: Record<HighlightType, string> = {
  tense_marker: 'Tense Marker',
  verb: 'Verb',
  subject: 'Subject',
  object: 'Object',
  connector: 'Connector',
  key_phrase: 'Key Phrase',
  complement: 'Complement',
  modifier: 'Modifier',
};

export function Legend() {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-700 mb-3">Highlight Legend</h3>
      <div className="flex flex-wrap gap-2">
        {(Object.entries(TYPE_COLORS) as [HighlightType, string][]).map(([type, colorClass]) => (
          <div key={type} className="flex items-center text-xs">
            <span className={`w-3 h-3 rounded-full mr-1.5 border ${colorClass.split(' ')[0]} ${colorClass.split(' ')[2]}`}></span>
            <span className="text-slate-600 font-medium">{TYPE_LABELS[type]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
