import { useCallback, useEffect, useRef, useState } from "react";

export type SelfHostedSpeechStatus = "idle" | "connecting" | "listening" | "error";

type SelfHostedSpeechOptions = {
  language: string;
  onTokens: (tokens: string[]) => void;
  onVoiceActivity?: (active: boolean) => void;
};

type SpeechMessage = {
  tokens?: unknown;
  error?: unknown;
};

const speechSocketUrl = import.meta.env["VITE_SPEECH_WS_URL"]?.trim() ?? "";

function isConstraintError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    (error.name === "OverconstrainedError" || error.name === "TypeError")
  );
}

async function getMicrophoneStream(): Promise<MediaStream> {
  const rawAudio: MediaTrackConstraints = {
    channelCount: { ideal: 1 },
    echoCancellation: false,
    noiseSuppression: false,
    autoGainControl: false,
    sampleRate: { ideal: 48000 },
  };

  try {
    return await navigator.mediaDevices.getUserMedia({ audio: rawAudio });
  } catch (error) {
    if (!isConstraintError(error)) throw error;
  }

  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });
  } catch (error) {
    if (!isConstraintError(error)) throw error;
    return navigator.mediaDevices.getUserMedia({ audio: true });
  }
}

function getSpeechSocketConfigurationError(): string | null {
  let url: URL;
  try {
    url = new URL(speechSocketUrl);
  } catch {
    return "The self-hosted speech URL is invalid.";
  }

  const isLoopback = (hostname: string) =>
    hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";

  if (isLoopback(url.hostname) && !isLoopback(window.location.hostname)) {
    return "The speech URL points to localhost, which is not reachable from this device. Configure a reachable speech server URL.";
  }
  if (window.location.protocol === "https:" && url.protocol !== "wss:") {
    return "The speech URL must use wss:// when the app is opened over HTTPS.";
  }
  if (url.protocol !== "ws:" && url.protocol !== "wss:") {
    return "The speech URL must use ws:// or wss://.";
  }
  return null;
}

export function useSelfHostedSpeech({ language, onTokens, onVoiceActivity }: SelfHostedSpeechOptions) {
  const [status, setStatus] = useState<SelfHostedSpeechStatus>("idle");
  const [error, setError] = useState("");
  const onTokensRef = useRef(onTokens);
  const onVoiceActivityRef = useRef(onVoiceActivity);
  const voiceActiveRef = useRef(false);
  const languageRef = useRef(language);
  const sessionRef = useRef(0);
  const activeRef = useRef(false);
  const socketRef = useRef<WebSocket | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<AudioWorkletNode | null>(null);

  onTokensRef.current = onTokens;
  onVoiceActivityRef.current = onVoiceActivity;
  languageRef.current = language;

  const setVoiceActivity = useCallback((active: boolean) => {
    if (voiceActiveRef.current === active) return;
    voiceActiveRef.current = active;
    onVoiceActivityRef.current?.(active);
  }, []);

  const releaseResources = useCallback((sendStop: boolean) => {
    const socket = socketRef.current;
    socketRef.current = null;
    if (socket) {
      if (sendStop && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ type: "stop" }));
      }
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    }

    processorRef.current?.port.postMessage("flush");
    processorRef.current?.disconnect();
    sourceRef.current?.disconnect();
    processorRef.current = null;
    sourceRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    const audioContext = audioContextRef.current;
    audioContextRef.current = null;
    if (audioContext && audioContext.state !== "closed") void audioContext.close();
  }, []);

  const stop = useCallback(() => {
    sessionRef.current += 1;
    activeRef.current = false;
    setVoiceActivity(false);
    releaseResources(true);
    setStatus("idle");
  }, [releaseResources, setVoiceActivity]);

  const start = useCallback(async () => {
    if (activeRef.current) return;
    if (!speechSocketUrl) {
      setError("Self-hosted speech is not configured. Set VITE_SPEECH_WS_URL and reload.");
      setStatus("error");
      return;
    }
    const configurationError = getSpeechSocketConfigurationError();
    if (configurationError) {
      setError(configurationError);
      setStatus("error");
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia || !window.AudioWorkletNode) {
      setError("This browser does not support microphone capture with AudioWorklet.");
      setStatus("error");
      return;
    }

    activeRef.current = true;
    const sessionId = sessionRef.current + 1;
    sessionRef.current = sessionId;
    setError("");
    setStatus("connecting");

    try {
      const stream = await getMicrophoneStream();
      if (sessionRef.current !== sessionId) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;

      const socket = new WebSocket(speechSocketUrl);
      socket.binaryType = "arraybuffer";
      socketRef.current = socket;
      await new Promise<void>((resolve, reject) => {
        let settled = false;
        const timeout = { id: undefined as number | undefined };
        const fail = (cause: Error) => {
          if (settled) return;
          settled = true;
          if (timeout.id !== undefined) window.clearTimeout(timeout.id);
          reject(cause);
        };
        timeout.id = window.setTimeout(
          () => fail(new Error("Speech server connection timed out.")),
          10000,
        );
        socket.addEventListener(
          "open",
          () => {
            if (settled) return;
            settled = true;
            if (timeout.id !== undefined) window.clearTimeout(timeout.id);
            resolve();
          },
          { once: true },
        );
        socket.addEventListener(
          "error",
          () => fail(new Error("Could not connect to the speech server.")),
          { once: true },
        );
        socket.addEventListener(
          "close",
          () => fail(new Error("The speech server connection closed before it opened.")),
          { once: true },
        );
      });
      if (sessionRef.current !== sessionId) {
        releaseResources(false);
        return;
      }

      socket.addEventListener("message", (event: MessageEvent<string>) => {
        if (sessionRef.current !== sessionId || typeof event.data !== "string") return;
        let message: SpeechMessage;
        try {
          message = JSON.parse(event.data) as SpeechMessage;
        } catch {
          setError("The speech server returned an invalid response.");
          return;
        }
        if (typeof message.error === "string") {
          setError(message.error);
          setStatus("error");
          return;
        }
        if (Array.isArray(message.tokens)) {
          const tokens = message.tokens.filter(
            (token): token is string => typeof token === "string",
          );
          if (tokens.length > 0) onTokensRef.current(tokens);
        }
      });
      socket.addEventListener("close", () => {
        if (sessionRef.current !== sessionId || !activeRef.current) return;
        activeRef.current = false;
        releaseResources(false);
        setError("The speech server connection closed.");
        setStatus("error");
      });
      socket.send(JSON.stringify({ type: "start", language: languageRef.current }));

      const audioContext = new AudioContext({ latencyHint: "interactive" });
      audioContextRef.current = audioContext;
      await audioContext.audioWorklet.addModule("/speech-pcm-worklet.js");
      if (sessionRef.current !== sessionId) {
        releaseResources(false);
        return;
      }
      await audioContext.resume();
      const source = audioContext.createMediaStreamSource(stream);
      const processor = new AudioWorkletNode(audioContext, "speech-pcm-processor", {
        numberOfInputs: 1,
        numberOfOutputs: 1,
        outputChannelCount: [1],
      });
      sourceRef.current = source;
      processorRef.current = processor;
      processor.port.onmessage = (event: MessageEvent<ArrayBuffer>) => {
        if (event.data === "speech-start") {
          setVoiceActivity(true);
          return;
        }
        if (event.data === "speech-end") {
          setVoiceActivity(false);
          return;
        }
        if (sessionRef.current === sessionId && socket.readyState === WebSocket.OPEN) {
          socket.send(event.data);
        }
      };
      source.connect(processor);
      processor.connect(audioContext.destination);
      setStatus("listening");
    } catch (cause) {
      if (sessionRef.current !== sessionId) return;
      activeRef.current = false;
      releaseResources(false);
      setError(cause instanceof Error ? cause.message : "Could not start self-hosted speech.");
      setStatus("error");
    }
  }, [releaseResources, setVoiceActivity]);

  useEffect(
    () => () => {
      sessionRef.current += 1;
      activeRef.current = false;
      setVoiceActivity(false);
      releaseResources(true);
    },
    [releaseResources, setVoiceActivity],
  );

  return { configured: Boolean(speechSocketUrl), status, error, start, stop };
}
