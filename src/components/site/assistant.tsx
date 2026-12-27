"use client";

import { Mic, SendHorizontal, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import {
  assistantText, bubbleTopics, findTopic, starterTopics, topics, type TopicId,
} from "@/data/assistant";
import { useI18n } from "@/i18n/client";
import { localize } from "@/i18n/config";
import { createBrowserStore } from "@/lib/browser-store";
import { useSpeech } from "@/lib/use-speech";
import { cn } from "@/lib/utils";

import { Arrow } from "./layout-parts";

type Message = { role: "user" | "assistant"; text: string; topic?: TopicId };

const speechLanguages = { pl: "pl-PL", nl: "nl-NL", en: "en-GB" };
const bubble = "rounded-full border border-input bg-mist px-4 py-2 text-sm font-medium shadow-md hover:border-navy";
const chip = "rounded-full border px-3.5 py-1.5 text-left text-sm hover:border-navy";
const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;

const hiddenStore = createBrowserStore<boolean>(
  "kropka_assistant_hidden",
  false,
  "sessionStorage",
  (value): value is boolean => typeof value === "boolean",
);

/** Typt een antwoord letter voor letter. Schermlezers krijgen de hele tekst ineens. */
function Typed({ text, onDone }: { text: string; onDone: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => {
      if (instant || count >= text.length) onDone();
      else setCount(count + 1);
    }, 15);
    return () => clearTimeout(timer);
  }, [count, text, onDone]);

  return (
    <>
      <span aria-hidden>{text.slice(0, count)}</span>
      <span className="sr-only">{text}</span>
    </>
  );
}

export function Assistant() {
  const { lang, t } = useI18n();
  const isHome = usePathname() === `/${lang}`;
  const hidden = hiddenStore.useValue();
  const [open, setOpen] = useState(false);
  const [mobileBubbles, setMobileBubbles] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [thinking, setThinking] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const stopTyping = useCallback(() => setTyping(false), []);
  const speech = useSpeech({
    lang: speechLanguages[lang],
    onText: setInput,
    onDone: (text) => ask(text),
    onError: () => toast.error(localize(assistantText.micError, lang)),
  });

  useEffect(() => () => clearTimeout(timer.current), []);

  // Houd het laatste bericht in beeld, ook tijdens het typen.
  useEffect(() => {
    const element = list.current;
    if (!open || !element) return;
    // Bij alleen de begroeting blijft die bovenaan staan, met de vragen eronder.
    const scroll = () => element.scrollTo({ top: element.querySelector("p + p") ? element.scrollHeight : 0 });
    scroll();
    const observer = new MutationObserver(scroll);
    observer.observe(element, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [open]);

  useEffect(() => {
    if (open && isDesktop()) field.current?.focus();
  }, [open]);

  function ask(question: string, topic = findTopic(question)) {
    const text = question.trim();
    if (!text) return;
    setInput("");
    setTyping(false);
    setThinking(true);
    setMessages((current) => [...current, { role: "user", text }]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const answer = topic ? topics[topic].answer : assistantText.fallback;
      setThinking(false);
      setTyping(true);
      setMessages((current) => [...current, { role: "assistant", text: localize(answer, lang), topic }]);
    }, 700);
  }

  function openChat(topic?: TopicId) {
    setOpen(true);
    setMobileBubbles(false);
    if (topic) {
      ask(localize(topics[topic].question, lang), topic);
    } else if (messages.length === 0) {
      setMessages([{ role: "assistant", text: localize(assistantText.greeting, lang) }]);
      setTyping(true);
    }
  }

  function closeChat() {
    speech.cancel();
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  }

  if (!open) {
    const desktopBubbles = isHome && !hidden;
    return (
      <>
        <div
          className={cn(
            "fixed bottom-20 left-1/2 z-40 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col items-center gap-2.5 md:right-5 md:bottom-22 md:left-auto md:translate-x-0 md:items-end md:gap-2",
            mobileBubbles ? "flex" : "hidden",
            desktopBubbles ? "md:flex" : "md:hidden",
          )}
        >
          {bubbleTopics.map((id) => (
            <button key={id} type="button" onClick={() => openChat(id)} className={bubble}>
              {localize(topics[id].question, lang)}
            </button>
          ))}
          <button type="button" onClick={() => openChat()} className={cn(bubble, "border-dashed border-input text-muted-foreground md:hidden")}>
            {localize(assistantText.other, lang)}
          </button>
          <button
            type="button"
            aria-label={localize(assistantText.hide, lang)}
            onClick={() => {
              setMobileBubbles(false);
              if (isDesktop()) hiddenStore.set(true);
            }}
            className="flex size-8 items-center justify-center rounded-full border border-input bg-mist shadow-md hover:border-navy"
          >
            <X aria-hidden className="size-4 text-brand-orange" />
          </button>
        </div>
        <button
          ref={opener}
          type="button"
          onClick={() => (isDesktop() ? openChat() : setMobileBubbles(!mobileBubbles))}
          className="fixed bottom-4 left-1/2 z-40 flex h-13 -translate-x-1/2 items-center gap-2.5 overflow-hidden rounded-full bg-navy px-6 font-semibold whitespace-nowrap text-white shadow-lg hover:bg-navy/90 md:right-5 md:bottom-5 md:left-auto md:translate-x-0"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-flash bg-linear-to-r from-transparent via-white/45 to-transparent motion-reduce:hidden"
          />
          <Sparkles aria-hidden className="relative size-5 text-brand-orange" />
          <span className="relative">{localize(assistantText.button, lang)}</span>
        </button>
      </>
    );
  }

  const busy = thinking || typing;
  const last = messages.at(-1);
  const topic = last?.topic ? topics[last.topic] : undefined;
  const asked = new Set(messages.map((message) => message.topic));
  const fresh = (ids: TopicId[]) => ids.filter((id) => !asked.has(id));
  const followUps = topic ? fresh(topic.next) : [];
  const suggestions = followUps.length > 0 ? followUps : fresh(starterTopics);

  return (
    <div
      role="dialog"
      aria-label={localize(assistantText.title, lang)}
      onKeyDown={(event) => event.key === "Escape" && closeChat()}
      className="fixed inset-0 z-50 flex h-dvh flex-col overflow-hidden bg-card md:inset-auto md:right-4 md:bottom-4 md:h-136 md:max-h-[calc(100dvh-2rem)] md:w-96 md:rounded-2xl md:border md:shadow-xl"
    >
      <div className="flex items-center gap-4 bg-navy px-5 py-4 text-white">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white">
          <Sparkles aria-hidden className="size-5 text-brand-orange" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-bold">{localize(assistantText.title, lang)}</p>
          <p className="text-[13px] text-white/80">{localize(assistantText.subtitle, lang)}</p>
        </div>
        <button
          type="button"
          aria-label={t.close}
          onClick={closeChat}
          className="flex size-11 items-center justify-center rounded-full hover:bg-white/15 focus-visible:-outline-offset-3 focus-visible:outline-white"
        >
          <X aria-hidden className="size-5 text-brand-orange" />
        </button>
      </div>

      <div ref={list} role="log" className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-5 text-[15px] leading-normal">
        {messages.map((message, i) => (
          <p
            key={i}
            className={cn(
              "relative max-w-[88%] rounded-2xl px-4 py-2.5 wrap-anywhere",
              message.role === "user" ? "self-end rounded-br-sm bg-navy text-white" : "self-start rounded-bl-sm bg-muted",
            )}
          >
            {typing && i === messages.length - 1 ? <Typed key={i} text={message.text} onDone={stopTyping} /> : message.text}
          </p>
        ))}
        {thinking && (
          <p className="flex gap-1 self-start rounded-2xl rounded-bl-sm bg-muted px-4 py-3.5">
            <span className="sr-only">{localize(assistantText.thinking, lang)}</span>
            <span aria-hidden className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
            <span aria-hidden className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:150ms]" />
            <span aria-hidden className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:300ms]" />
          </p>
        )}
        {!busy && (
          <div className="flex flex-wrap gap-2">
            {topic?.link && (
              <Link
                href={`/${lang}${topic.link.path}`}
                onClick={() => !isDesktop() && closeChat()}
                className={cn(chip, "border-primary bg-primary font-semibold text-primary-foreground hover:bg-primary/80")}
              >
                {localize(topic.link.label, lang)}<Arrow />
              </Link>
            )}
            {suggestions.map((id) => (
              <button key={id} type="button" onClick={() => ask(localize(topics[id].question, lang), id)} className={chip}>
                {localize(topics[id].question, lang)}
              </button>
            ))}
            <button type="button" onClick={() => field.current?.focus()} className={cn(chip, "border-dashed border-input text-muted-foreground")}>
              {localize(assistantText.other, lang)}
            </button>
          </div>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (busy) return;
          speech.cancel();
          ask(input);
        }}
        className="flex items-center gap-2 border-t p-3"
      >
        <input
          ref={field}
          value={input}
          maxLength={500}
          onChange={(event) => setInput(event.target.value)}
          aria-label={localize(assistantText.placeholderNoMic, lang)}
          placeholder={
            speech.listening
              ? localize(assistantText.listening, lang)
              : speech.supported
                ? localize(assistantText.placeholder, lang)
                : localize(assistantText.placeholderNoMic, lang)
          }
          className="h-11 min-w-0 flex-1 rounded-full border border-input px-4 text-base placeholder:text-sm placeholder:text-muted-foreground focus-visible:outline-offset-0"
        />
        {speech.supported && (
          <button
            type="button"
            aria-label={localize(assistantText.mic, lang)}
            aria-pressed={speech.listening}
            disabled={busy}
            onClick={speech.toggle}
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-full border hover:border-navy",
              speech.listening && "animate-pulse border-navy bg-navy text-white",
            )}
          >
            <Mic aria-hidden className="size-5 text-brand-orange" />
          </button>
        )}
        <button
          type="submit"
          aria-label={localize(assistantText.send, lang)}
          disabled={busy || !input.trim()}
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground disabled:bg-border disabled:text-muted-foreground"
        >
          <SendHorizontal aria-hidden className={cn("size-5", !busy && input.trim() && "text-brand-orange")} />
        </button>
      </form>
    </div>
  );
}
