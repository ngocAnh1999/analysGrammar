export function createBatches(sentences: string[], maxSentences: number = 3, maxChars: number = 800): string[][] {
  const batches: string[][] = [];
  let currentBatch: string[] = [];
  let currentCharCount = 0;

  for (const sentence of sentences) {
    const sentenceLength = sentence.length;
    
    // If a single sentence is longer than maxChars, we still have to put it in a batch by itself
    if (currentBatch.length === 0) {
      currentBatch.push(sentence);
      currentCharCount = sentenceLength;
    } else {
      // Check if adding this sentence would exceed limits
      if (currentBatch.length >= maxSentences || (currentCharCount + sentenceLength) > maxChars) {
        batches.push([...currentBatch]);
        currentBatch = [sentence];
        currentCharCount = sentenceLength;
      } else {
        currentBatch.push(sentence);
        currentCharCount += sentenceLength;
      }
    }
  }

  if (currentBatch.length > 0) {
    batches.push(currentBatch);
  }

  return batches;
}
