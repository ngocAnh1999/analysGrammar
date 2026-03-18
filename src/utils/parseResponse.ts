import type { SentenceAnalysis } from '../types/grammar';

export function parseResponse(response: string): SentenceAnalysis[] {
  try {
    // Attempt to strip markdown fences if GPT wrapped the response
    let cleanResponse = response.trim();
    if (cleanResponse.startsWith('```json')) {
      cleanResponse = cleanResponse.replace(/^```json/, '');
    } else if (cleanResponse.startsWith('```')) {
      cleanResponse = cleanResponse.replace(/^```/, '');
    }
    
    if (cleanResponse.endsWith('```')) {
      cleanResponse = cleanResponse.replace(/```$/, '');
    }
    
    cleanResponse = cleanResponse.trim();
    
    const parsed = JSON.parse(cleanResponse);
    
    if (!Array.isArray(parsed)) {
       throw new Error('Response is not a JSON array');
    }
    
    // Basic validation
    for (const item of parsed) {
      if (!item.sentence || !item.translation || !item.tense || !item.tense_usage || !item.structure || !Array.isArray(item.highlights)) {
        throw new Error('Invalid schema: Missing required keys');
      }
      
      for (const highlight of item.highlights) {
        if (!highlight.text || !highlight.type || !highlight.explanation) {
             throw new Error('Invalid schema: Missing highlight keys');
        }
      }
    }
    
    return parsed as SentenceAnalysis[];
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to parse GPT response: ${error.message}`);
    }
    throw new Error('Failed to parse GPT response');
  }
}
