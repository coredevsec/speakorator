import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, BookmarkPlus, Mic, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { SiteNavbar } from "../components/site-navbar";
import { supabase } from "../lib/supabase";
import { checkSubscriptionAccess } from "../lib/subscription-access";
import {
  getBrowserSpeechLanguage,
  getStoredSpeechLanguage,
  saveSpeechLanguage,
  SPEECH_LANGUAGES,
  type SpeechLanguage,
} from "../lib/speech-recognition";

const PRACTICE_TOOLS_KEY = "orator.practice-tools.";
const SAVED_PRACTICES_KEY = "orator.saved-practices";

type SavedDictation = {
  id: string;
  title: string;
  text: string;
  language?: SpeechLanguage;
  savedAt: string;
};

function speechTokens(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

function normalizeSpeechToken(token: string): string {
  return token.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");
}

function normalizedPhrase(text: string): string {
  return speechTokens(text).map(normalizeSpeechToken).filter(Boolean).join(" ");
}

type RecognitionResult = {
  isFinal: boolean;
  0: { transcript: string };
};

type RecognitionEvent = {
  resultIndex: number;
  results: ArrayLike<RecognitionResult>;
};

type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onaudiostart: (() => void) | null;
  onaudioend: (() => void) | null;
  onresult: ((event: RecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  start: () => void;
  abort: () => void;
};

function getRecognitionConstructor(): (new () => Recognition) | null {
  if (typeof window === "undefined") return null;
  const browserWindow = window as unknown as Record<string, unknown>;
  return (browserWindow["SpeechRecognition"] ??
    browserWindow["webkitSpeechRecognition"] ??
    null) as (new () => Recognition) | null;
}

function saveVoiceTypingPreference(userId: string, enabled: boolean) {
  try {
    const key = `${PRACTICE_TOOLS_KEY}${userId}`;
    const preferences = JSON.parse(window.localStorage.getItem(key) ?? "{}") as Record<
      string,
      unknown
    >;
    window.localStorage.setItem(
      key,
      JSON.stringify({ ...preferences, voiceTypingEnabled: enabled }),
    );
  } catch {
    window.localStorage.setItem(
      `${PRACTICE_TOOLS_KEY}${userId}`,
      JSON.stringify({ voiceTypingEnabled: enabled }),
    );
  }
}

export const Route = createFileRoute("/voice-typing")({
  head: () => ({ meta: [{ name: "robots", content: "noindex, nofollow" }] }),
  component: VoiceTypingPage,
});

function VoiceTypingPage() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [checking, setChecking] = useState(true);
  const [supported, setSupported] = useState(false);
  const [speechLanguage, setSpeechLanguage] = useState<SpeechLanguage | "">("");
  const [listening, setListening] = useState(false);
  const [starting, setStarting] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const recognitionLanguage = speechLanguage || getBrowserSpeechLanguage();
  const recognitionRef = useRef<Recognition | null>(null);
  const wantsListeningRef = useRef(false);
  const userIdRef = useRef("");
  const restartTimerRef = useRef<number | null>(null);
  const restartAttemptsRef = useRef(0);
  const transcriptRef = useRef("");
  const recentFinalPhrasesRef = useRef(new Map<string, number>());
  const interimRef = useRef("");
  const flushedInterimRef = useRef<{ tokens: string[]; time: number } | null>(null);

  useEffect(() => {
    setSupported(getRecognitionConstructor() !== null);
    const storedLanguage = getStoredSpeechLanguage();
    if (storedLanguage) setSpeechLanguage(storedLanguage);
  }, []);

  useEffect(() => {
    if (!supabase) {
      void navigate({ to: "/sign-in", replace: true });
      return;
    }
    let active = true;
    void supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return;
      const user = data.session?.user;
      if (!user) {
        void navigate({ to: "/sign-in", replace: true });
        return;
      }
      const access = await checkSubscriptionAccess(user.id);
      if (!active) return;
      if (access.error || !access.allowed) {
        void navigate({ to: "/billing", replace: true });
        return;
      }
      setUserId(user.id);
      userIdRef.current = user.id;
      setChecking(false);
    });
    return () => {
      active = false;
    };
  }, [navigate]);

  const commitInterim = useCallback(() => {
    const pending = interimRef.current.trim();
    if (!pending) return transcriptRef.current;
    const tokens = speechTokens(pending);
    const committed = `${transcriptRef.current.trimEnd()}${transcriptRef.current.trim() ? " " : ""}${tokens.join(" ")}`;
    transcriptRef.current = committed;
    flushedInterimRef.current = { tokens, time: Date.now() };
    interimRef.current = "";
    setTranscript(committed);
    setInterimTranscript("");
    return committed;
  }, []);

  const stopListening = useCallback(
    (savePreference = true) => {
      wantsListeningRef.current = false;
      commitInterim();
      if (restartTimerRef.current !== null) {
        window.clearTimeout(restartTimerRef.current);
        restartTimerRef.current = null;
      }
      const recognition = recognitionRef.current;
      recognitionRef.current = null;
      try {
        recognition?.abort();
      } catch {
        // The browser may already have stopped recognition.
      }
      setListening(false);
      setStarting(false);
      setInterimTranscript("");
      if (savePreference && userId) saveVoiceTypingPreference(userId, false);
    },
    [commitInterim, userId],
  );

  const startListening = useCallback(() => {
    if (wantsListeningRef.current) return;
    const RecognitionConstructor = getRecognitionConstructor();
    if (!RecognitionConstructor) {
      setError("Voice typing is not supported in this browser. Try Chrome or Edge.");
      return;
    }
    setError("");
    wantsListeningRef.current = true;
    setStarting(true);
    restartAttemptsRef.current = 0;
    const recognition = new RecognitionConstructor();
    const handledFinalResults = new Set<number>();
    recognition.lang = recognitionLanguage;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onaudiostart = () => {
      if (recognitionRef.current === recognition) {
        setStarting(false);
        setListening(true);
      }
    };
    recognition.onaudioend = () => {
      if (recognitionRef.current === recognition) {
        setListening(false);
        if (wantsListeningRef.current) setStarting(true);
      }
    };
    const scheduleRestart = () => {
      if (!wantsListeningRef.current || recognitionRef.current !== recognition) return;
      if (restartAttemptsRef.current >= 5) {
        wantsListeningRef.current = false;
        recognitionRef.current = null;
        setListening(false);
        setStarting(false);
        setError(
          "Speech recognition could not reconnect. Check your connection and tap Start dictation to retry.",
        );
        return;
      }
      const delay = Math.min(500 * 2 ** restartAttemptsRef.current, 8000);
      restartAttemptsRef.current += 1;
      restartTimerRef.current = window.setTimeout(() => {
        restartTimerRef.current = null;
        if (!wantsListeningRef.current || recognitionRef.current !== recognition) return;
        handledFinalResults.clear();
        setStarting(true);
        try {
          recognition.start();
        } catch {
          scheduleRestart();
        }
      }, delay);
    };
    recognition.onresult = (event) => {
      if (recognitionRef.current !== recognition) return;
      restartAttemptsRef.current = 0;
      setError("");
      let preview = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        if (!result) continue;
        const spokenText = result[0].transcript.trim();
        if (result.isFinal && spokenText) {
          if (handledFinalResults.has(index)) continue;
          handledFinalResults.add(index);
          const tokens = speechTokens(spokenText);
          const phrase = normalizedPhrase(spokenText);
          const now = Date.now();
          for (const [recentPhrase, timestamp] of recentFinalPhrasesRef.current) {
            if (now - timestamp > 5000) recentFinalPhrasesRef.current.delete(recentPhrase);
          }
          const lastPhraseTime = recentFinalPhrasesRef.current.get(phrase);
          const repeatedFinal =
            tokens.length > 1 && lastPhraseTime !== undefined && now - lastPhraseTime < 2500;
          let overlap = 0;
          const flushedInterim = flushedInterimRef.current;
          if (!repeatedFinal && flushedInterim && now - flushedInterim.time < 5000) {
            const maxOverlap = Math.min(flushedInterim.tokens.length, tokens.length);
            for (let size = maxOverlap; size > 0; size -= 1) {
              const oldSuffix = flushedInterim.tokens.slice(-size).map(normalizeSpeechToken);
              const newPrefix = tokens.slice(0, size).map(normalizeSpeechToken);
              if (oldSuffix.every((token, tokenIndex) => token === newPrefix[tokenIndex])) {
                overlap = size;
                break;
              }
            }
          }
          flushedInterimRef.current = null;
          const newTokens = repeatedFinal ? [] : tokens.slice(overlap);
          if (newTokens.length > 0) {
            const cleanText = newTokens.join(" ");
            transcriptRef.current = `${transcriptRef.current.trimEnd()}${transcriptRef.current.trim() ? " " : ""}${cleanText}`;
            setTranscript(transcriptRef.current);
          }
          if (!repeatedFinal) recentFinalPhrasesRef.current.set(phrase, now);
        } else if (!result.isFinal) {
          preview += result[0].transcript;
        }
      }
      interimRef.current = preview.trim();
      setInterimTranscript(interimRef.current);
    };
    recognition.onerror = (event) => {
      if (event.error === "aborted") {
        // Some browsers abort a session while rotating audio devices; onend resumes it.
      } else if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setError("Microphone access was denied. Allow microphone access in your browser settings.");
        stopListening();
      } else if (event.error === "audio-capture") {
        setError("No microphone is available. Connect or enable one, then try again.");
        stopListening();
      } else if (event.error === "network") {
        setError("Speech connection interrupted. Reconnecting...");
      } else if (event.error !== "no-speech" && event.error) {
        setError(`Voice typing error: ${event.error}. Please try again.`);
        stopListening();
      }
    };
    recognition.onend = () => {
      setListening(false);
      if (wantsListeningRef.current && recognitionRef.current === recognition) {
        setStarting(true);
        commitInterim();
        scheduleRestart();
        return;
      }
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      setStarting(false);
      if (!wantsListeningRef.current) {
        setListening(false);
        setInterimTranscript("");
      }
    };
    recognitionRef.current = recognition;
    try {
      recognition.start();
      if (userId) saveVoiceTypingPreference(userId, true);
    } catch {
      wantsListeningRef.current = false;
      recognitionRef.current = null;
      setListening(false);
      setStarting(false);
      setError("Could not start voice typing. Please try again.");
    }
  }, [commitInterim, recognitionLanguage, stopListening, userId]);

  useEffect(
    () => () => {
      wantsListeningRef.current = false;
      if (restartTimerRef.current !== null) window.clearTimeout(restartTimerRef.current);
      const recognition = recognitionRef.current;
      recognitionRef.current = null;
      try {
        recognition?.abort();
      } catch {
        // The browser may already have stopped recognition.
      }
      if (userIdRef.current) saveVoiceTypingPreference(userIdRef.current, false);
    },
    [],
  );

  useEffect(() => {
    if (!saveMessage) return;
    const timeoutId = window.setTimeout(() => setSaveMessage(""), 3500);
    return () => window.clearTimeout(timeoutId);
  }, [saveMessage]);

  function saveDictation() {
    const content = commitInterim().trim();
    if (!content) return;
    try {
      const saved = JSON.parse(
        window.localStorage.getItem(SAVED_PRACTICES_KEY) ?? "[]",
      ) as SavedDictation[];
      if (
        saved.some(
          (item) =>
            item.text === content && (!item.language || item.language === recognitionLanguage),
        )
      ) {
        setSaveMessage("This dictation is already in your Library.");
        return;
      }
      const next: SavedDictation[] = [
        {
          id: crypto.randomUUID(),
          title: content.split(/[.!?]/)[0]?.slice(0, 48) || "Voice dictation",
          text: content,
          language: recognitionLanguage,
          savedAt: new Date().toISOString(),
        },
        ...saved,
      ].slice(0, 20);
      window.localStorage.setItem(SAVED_PRACTICES_KEY, JSON.stringify(next));
      setSaveMessage("Dictation saved to your Library.");
    } catch {
      setSaveMessage("Could not save this dictation. Check your browser storage and try again.");
    }
  }

  const hasTranscript = Boolean(transcript.trim() || interimTranscript.trim());
  const isActive = listening || starting;
  const dictationActionLabel = listening
    ? "Pause dictation"
    : starting
      ? "Connecting..."
      : hasTranscript
        ? "Resume dictation"
        : "Start dictation";
  const dictationAriaLabel = starting ? "Cancel dictation startup" : dictationActionLabel;

  if (checking) return <main className="auth-page min-h-screen" aria-busy="true" />;

  return (
    <main className="account-page min-h-screen">
      <SiteNavbar brandTo="/practice" />
      <section className="voice-typing-page">
        <p className="practice-kicker">ORATOR PLUS</p>
        <h1>Voice typing</h1>
        <p className="account-page-intro">
          Speak naturally. Your words will appear here as they are recognized.
        </p>
        <label className="speech-language-control voice-typing-language">
          <span>Speech recognition language</span>
          <select
            aria-label="Speech recognition language"
            value={speechLanguage}
            disabled={isActive}
            onChange={(event) => {
              const language = event.target.value as SpeechLanguage | "";
              setSpeechLanguage(language);
              if (language) saveSpeechLanguage(language);
            }}
            className="practice-select bg-transparent text-foreground outline-none"
          >
            <option value="">Choose language</option>
            {SPEECH_LANGUAGES.map((language) => (
              <option key={language.code} value={language.code}>
                {language.label}
              </option>
            ))}
          </select>
        </label>
        <label className="sr-only" htmlFor="voice-transcript">
          Dictated text
        </label>
        <textarea
          id="voice-transcript"
          className="voice-typing-editor"
          value={`${transcript}${interimTranscript ? `${transcript ? " " : ""}${interimTranscript}` : ""}`}
          onChange={(event) => {
            transcriptRef.current = event.target.value;
            interimRef.current = "";
            flushedInterimRef.current = null;
            setTranscript(event.target.value);
            setInterimTranscript("");
          }}
          placeholder="Start dictation to see your words here."
        />
        <p className="sr-only" aria-live="polite">
          {interimTranscript ? `Recognizing: ${interimTranscript}` : ""}
        </p>
        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}
        {!supported && <p className="auth-error">Use Chrome or Edge for live voice typing.</p>}
        {saveMessage && (
          <p className="auth-message" role="status">
            {saveMessage}
          </p>
        )}
        <div className="voice-typing-actions">
          <button
            type="button"
            className="settings-save"
            onClick={() => (isActive ? stopListening() : startListening())}
            disabled={!supported}
            aria-label={dictationAriaLabel}
          >
            {isActive ? (
              <Pause className="h-4 w-4" />
            ) : hasTranscript ? (
              <Play className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
            {dictationActionLabel}
          </button>
          <button
            type="button"
            className="settings-billing-link"
            onClick={saveDictation}
            disabled={!transcript.trim() && !interimTranscript.trim()}
          >
            <BookmarkPlus className="h-4 w-4" /> Save to Library
          </button>
          <Link
            to="/practice"
            search={{ tab: "speaking" }}
            className="settings-billing-link"
            onClick={() => {
              if (userId) saveVoiceTypingPreference(userId, false);
            }}
          >
            <ArrowLeft className="h-4 w-4" /> Back to practice
          </Link>
        </div>
      </section>
    </main>
  );
}
