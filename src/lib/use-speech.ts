import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Recognition = {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type RecognitionConstructor = new () => Recognition;

function getRecognition() {
  const source = window as unknown as {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };
  return source.SpeechRecognition ?? source.webkitSpeechRecognition;
}

const subscribe = () => () => {};

type Options = {
  lang: string;
  onText: (text: string) => void;
  onDone: (text: string) => void;
  onError: () => void;
};

/** Spraak naar tekst via de browser, als die dat ondersteunt. */
export function useSpeech({ lang, onText, onDone, onError }: Options) {
  const supported = useSyncExternalStore(subscribe, () => Boolean(getRecognition()), () => false);
  const [listening, setListening] = useState(false);
  const active = useRef<Recognition | null>(null);

  useEffect(() => () => active.current?.abort(), []);

  function cancel() {
    active.current?.abort();
    active.current = null;
    setListening(false);
  }

  function toggle() {
    if (listening) {
      active.current?.stop();
      return;
    }
    const Recognizer = getRecognition();
    if (!Recognizer) return;
    const recognition = new Recognizer();
    let text = "";
    recognition.lang = lang;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      text = Array.from(event.results, (result) => result[0].transcript).join("");
      onText(text);
    };
    recognition.onerror = (event) => {
      if (event.error !== "aborted" && event.error !== "no-speech") onError();
    };
    recognition.onend = () => {
      if (active.current !== recognition) return;
      active.current = null;
      setListening(false);
      if (text.trim()) onDone(text);
    };
    active.current = recognition;
    setListening(true);
    recognition.start();
  }

  return { supported, listening, toggle, cancel };
}
