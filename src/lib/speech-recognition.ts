export const SPEECH_LANGUAGE_STORAGE_KEY = "orator.speech-language";

export const SPEECH_LANGUAGES = [
  { code: "en-US", label: "English (United States)" },
  { code: "en-GB", label: "English (United Kingdom)" },
  { code: "en-AU", label: "English (Australia)" },
  { code: "en-CA", label: "English (Canada)" },
  { code: "en-IN", label: "English (India)" },
  { code: "es-ES", label: "Spanish (Spain)" },
  { code: "es-MX", label: "Spanish (Mexico)" },
  { code: "fr-FR", label: "French" },
  { code: "de-DE", label: "German" },
  { code: "pt-BR", label: "Portuguese (Brazil)" },
] as const;

export type SpeechLanguage = (typeof SPEECH_LANGUAGES)[number]["code"];

export function getBrowserSpeechLanguage(): SpeechLanguage {
  if (typeof navigator === "undefined") return "en-US";
  const browserLanguage = navigator.language.toLowerCase();
  return (
    SPEECH_LANGUAGES.find((language) => language.code.toLowerCase() === browserLanguage)?.code ??
    SPEECH_LANGUAGES.find(
      (language) => language.code.split("-")[0] === browserLanguage.split("-")[0],
    )?.code ??
    "en-US"
  );
}

export function getStoredSpeechLanguage(): SpeechLanguage | null {
  if (typeof window === "undefined") return null;
  try {
    const savedLanguage = window.localStorage.getItem(SPEECH_LANGUAGE_STORAGE_KEY);
    return SPEECH_LANGUAGES.find((language) => language.code === savedLanguage)?.code ?? null;
  } catch {
    return null;
  }
}

export function getSavedSpeechLanguage(): SpeechLanguage {
  return getStoredSpeechLanguage() ?? getBrowserSpeechLanguage();
}

export function saveSpeechLanguage(language: SpeechLanguage): void {
  try {
    window.localStorage.setItem(SPEECH_LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Keep the selected language active for the current page if storage is unavailable.
  }
}

export function normalizeSpeechToken(token: string): string {
  return token
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}']/gu, "");
}

export function countFillerWords(text: string): number {
  const tokens = text.toLowerCase().match(/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu) ?? [];
  const commonFillers = new Set([
    "so",
    "like",
    "well",
    "basically",
    "actually",
    "literally",
  ]);
  let count = 0;

  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    const nextToken = tokens[index + 1];
    if (
      (token === "you" && nextToken === "know") ||
      (token === "i" && nextToken === "mean") ||
      ((token === "kind" || token === "sort") && nextToken === "of")
    ) {
      count += 1;
      index += 1;
    } else if (
      commonFillers.has(token) ||
      /^(?:u+m+|u+h+m*|h+m+|hu+m+|m+m+|e+r+m?|a+h+|e+h+)$/u.test(token)
    ) {
      count += 1;
    }
  }

  return count;
}

export function getUnseenTranscriptTail(previous: string[], current: string[]): string[] {
  if (current.length === 0) return [];
  if (current.length >= previous.length && previous.every((token, index) => token === current[index])) {
    return current.slice(previous.length);
  }
  if (current.every((token, index) => token === previous[index])) return [];

  const maxOverlap = Math.min(previous.length, current.length);
  for (let overlap = maxOverlap; overlap > 0; overlap -= 1) {
    const previousTail = previous.slice(-overlap);
    if (previousTail.every((token, index) => token === current[index])) {
      return current.slice(overlap);
    }
  }

  let sharedPrefix = 0;
  while (
    sharedPrefix < previous.length &&
    sharedPrefix < current.length &&
    previous[sharedPrefix] === current[sharedPrefix]
  ) {
    sharedPrefix += 1;
  }
  return current.slice(sharedPrefix);
}

export function alignSpeechTokens(expected: string[], heard: string[], cursor: number): number {
  const heardTokens = heard.filter(Boolean);
  if (heardTokens.length === 0 || cursor >= expected.length) return cursor;

  const lookaheadLimit = Math.min(heardTokens.length + 2, 10);
  const expectedWindow = expected.slice(cursor, cursor + lookaheadLimit);
  const skippedExpectedCost = 0.65;
  const extraHeardCost = 0.9;
  let previousRow = Array.from(
    { length: expectedWindow.length + 1 },
    (_, index) => index * skippedExpectedCost,
  );

  for (let heardIndex = 0; heardIndex < heardTokens.length; heardIndex += 1) {
    const currentRow = [(heardIndex + 1) * extraHeardCost];
    for (let expectedIndex = 0; expectedIndex < expectedWindow.length; expectedIndex += 1) {
      const matchCost = speechTokenDistance(heardTokens[heardIndex], expectedWindow[expectedIndex]);
      currentRow.push(
        Math.min(
          previousRow[expectedIndex] + matchCost,
          currentRow[expectedIndex] + skippedExpectedCost,
          previousRow[expectedIndex + 1] + extraHeardCost,
        ),
      );
    }
    previousRow = currentRow;
  }

  let bestEnd = 0;
  let bestCost = previousRow[0];
  for (let expectedIndex = 1; expectedIndex < previousRow.length; expectedIndex += 1) {
    if (previousRow[expectedIndex] < bestCost) {
      bestCost = previousRow[expectedIndex];
      bestEnd = expectedIndex;
    }
  }

  if (bestEnd <= 0 || bestCost / heardTokens.length > 0.45) return cursor;
  return Math.max(cursor, cursor + bestEnd);
}

function speechTokenDistance(first: string, second: string): number {
  if (first === second) return 0;
  if (Math.min(first.length, second.length) < 4) return 1;

  let previousRow = Array.from({ length: second.length + 1 }, (_, index) => index);
  for (let firstIndex = 1; firstIndex <= first.length; firstIndex += 1) {
    const currentRow = [firstIndex];
    for (let secondIndex = 1; secondIndex <= second.length; secondIndex += 1) {
      currentRow.push(
        Math.min(
          previousRow[secondIndex] + 1,
          currentRow[secondIndex - 1] + 1,
          previousRow[secondIndex - 1] +
            (first[firstIndex - 1] === second[secondIndex - 1] ? 0 : 1),
        ),
      );
    }
    previousRow = currentRow;
  }

  const distance = previousRow[second.length];
  return distance === 1 && distance / Math.max(first.length, second.length) <= 0.25 ? 0.25 : 1;
}

export function stableSpeechPrefix(previous: string[], current: string[]): string[] {
  let stableLength = 0;
  while (
    stableLength < previous.length &&
    stableLength < current.length &&
    previous[stableLength] === current[stableLength]
  ) {
    stableLength += 1;
  }
  return current.slice(0, stableLength);
}
