export function splitIntoSentences(text: string): string[] {
  // Split text by sentence terminators (. ! ?)
  // This is a basic implementation. It handles basic punctuation but might split on abbreviations
  // A robust implementation would use Intl.Segmenter or a specialized NLP library
  
  if (!text.trim()) return [];

  // Use a regex that splits on sentence-ending punctuation followed by whitespace or end of string.
  // We keep the punctuation attached to the sentence by using lookbehind if supported,
  // or capturing groups.
  
  const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' });
  const segments = segmenter.segment(text);
  
  const sentences: string[] = [];
  for (const segment of segments) {
    const trimmed = segment.segment.trim();
    if (trimmed) {
      sentences.push(trimmed);
    }
  }
  
  return sentences;
}
