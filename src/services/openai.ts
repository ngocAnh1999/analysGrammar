import type { SentenceAnalysis } from '../types/grammar';
import { parseResponse } from '../utils/parseResponse';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export async function analyzeGrammarWithRetry(sentences: string, apiKey: string, retryCount = 0): Promise<SentenceAnalysis[]> {
  const prompt = `
<instructions>
Analyze each sentence provided in <input>. Return a JSON array strictly following the schema in <schema>.
Rules:
- "text" in highlights must be an EXACT substring of the original sentence (case-sensitive).
- Return ONLY the raw JSON array. No markdown fences, no explanation, no extra text.
- If a sentence has multiple clauses, still return ONE object per sentence.
- EXTREMELY IMPORTANT: All output fields EXCEPT "sentence" and "text" MUST be written in Vietnamese. This means "tense", "tense_usage", "structure", and "explanation" must be explained clearly in Vietnamese for an English learner.
${retryCount > 0 ? '\nCRITICAL: Your previous response was NOT valid JSON. Return ONLY the raw JSON array, nothing else. DO NOT wrap with ```json.\n' : ''}
</instructions>

<schema>
[
  {
    "sentence": "string — original sentence, unchanged",
    "translation": "string — translation of the sentence into Vietnamese",
    "tense": "string — tense name in Vietnamese, e.g. Thì hiện tại hoàn thành tiếp diễn",
    "tense_usage": "string — brief reason why this tense is used, in Vietnamese",
    "structure": "string — sentence structure label, e.g. S + V + O, in Vietnamese",
    "highlights": [
      {
        "text": "string — exact substring from sentence",
        "type": "tense_marker | connector | key_phrase | subject | verb | object | complement | modifier",
        "explanation": "string — short explanation for this highlight, in Vietnamese"
      }
    ]
  }
]
</schema>

<example>
<example_input>
She has been studying English since 2020.
</example_input>
<example_output>
[
  {
    "sentence": "She has been studying English since 2020.",
    "translation": "Cô ấy đã học tiếng Anh từ năm 2020.",
    "tense": "Thì hiện tại hoàn thành tiếp diễn (Present Perfect Continuous)",
    "tense_usage": "Diễn tả một hành động bắt đầu trong quá khứ và vẫn đang tiếp diễn ở hiện tại",
    "structure": "S + has/have been + V-ing + O + trạng ngữ chỉ thời gian",
    "highlights": [
      { "text": "She", "type": "subject", "explanation": "Chủ ngữ của câu" },
      { "text": "has been studying", "type": "tense_marker", "explanation": "Dấu hiệu thì Hiện tại hoàn thành tiếp diễn: has + been + V-ing" },
      { "text": "English", "type": "object", "explanation": "Tân ngữ trực tiếp" },
      { "text": "since 2020", "type": "modifier", "explanation": "Trạng ngữ chỉ nguyên nhân mốc thời gian hành động bắt đầu" }
    ]
  }
]
</example_output>
</example>

<input>
${sentences}
</input>
`;

  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.1, // Keep it deterministic for JSON structure
    }),
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('UNAUTHORIZED');
    }
    const errObj = await response.json().catch(() => ({}));
    throw new Error(`OpenAI API Error: ${response.statusText} ${errObj.error?.message || ''}`);
  }

  const data = await response.json();
  const textContent = data.choices?.[0]?.message?.content;
  
  if (!textContent) {
    throw new Error('Empty response from OpenAI');
  }

  try {
    return parseResponse(textContent);
  } catch (err) {
    if (retryCount === 0) {
      console.warn('Initial parse failed, retrying once...', err);
      // Retry exactly once with the error message context
      return analyzeGrammarWithRetry(sentences, apiKey, 1);
    }
    throw new Error('Failed to parse response after retry. Output was not valid JSON.');
  }
}
