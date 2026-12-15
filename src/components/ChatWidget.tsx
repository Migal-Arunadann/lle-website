import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Asterisk } from "../lib/motion";
import { CONTACT_EMAIL } from "../lib/data";
import { goSection } from "../lib/router";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  error?: boolean;
};

const QUICK_PROMPTS = [
  "What does a website cost?",
  "Tell me about Agentic AI Solutions",
  "How do you handle medical compliance?",
];

const INITIAL_ASSISTANT: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Welcome to LLE Social Media. Ask anything about our websites, e-commerce and Shopify builds, medical content, mobile apps, or Agentic AI solutions.",
};

const CHAT_ENDPOINT =
  (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_CHAT_API_URL ||
  "/api/chat";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const prm = useReducedMotion();
  const [messages, setMessages] = useState<Message[]>([INITIAL_ASSISTANT]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, streaming, open]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const stopStream = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStreaming(false);
  };

  const resetChat = () => {
    stopStream();
    setMessages([INITIAL_ASSISTANT]);
  };

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || streaming) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: clean,
    };
    const assistantId = `a-${Date.now()}`;
    const nextHistory = [...messages, userMsg];

    setMessages([
      ...nextHistory,
      { id: assistantId, role: "assistant", content: "" },
    ]);
    setInput("");
    setStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const payload = nextHistory
        .filter((m) => m.id !== "welcome" && !m.error)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ messages: payload }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(
          errBody.error || `Assistant unavailable (${res.status}).`
        );
      }

      if (!res.body) {
        throw new Error("Empty response stream.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";

        for (const ev of events) {
          const line = ev
            .split("\n")
            .find((l) => l.startsWith("data:"));
          if (!line) continue;
          try {
            const data = JSON.parse(line.slice(5).trim());
            if (data.error) {
              throw new Error(data.error);
            }
            if (data.token) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + data.token }
                    : m
                )
              );
            }
          } catch (err) {
            if (err instanceof SyntaxError) continue;
            throw err;
          }
        }
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      const msg =
        (err as Error).message ||
        `Unable to connect right now. Write to ${CONTACT_EMAIL}.`;
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: msg, error: true }
            : m
        )
      );
    } finally {
      abortRef.current = null;
      setStreaming(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="LLE Studio Assistant"
            className="mb-3 flex h-[min(520px,calc(100vh-7rem))] w-[min(400px,calc(100vw-2.5rem))] flex-col overflow-hidden border border-line bg-ink shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-line bg-ink-2 px-4 py-3">
              <div className="min-w-0">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-coral">
                  <Asterisk className="h-3 w-3" />
                  <span>Studio Concierge</span>
                </p>
                <p className="mt-0.5 truncate font-display text-sm font-semibold text-paper">
                  Ask LLE Social Media
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset conversation"
                  className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-mist transition-colors hover:border-paper/40 hover:text-paper"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close AI assistant"
                  className="grid h-7 w-7 place-items-center border border-line text-mist transition-colors hover:border-coral hover:text-coral"
                >
                  <svg
                    viewBox="0 0 16 16"
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M3 3l10 10M13 3L3 13" />
                  </svg>
                </button>
              </div>
            </header>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <span className="mb-1 font-mono text-[9px] uppercase tracking-[0.2em] text-mist/70">
                    {m.role === "user" ? "You" : "LLE Studio"}
                  </span>
                  <div
                    className={`max-w-[88%] border px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "border-coral/40 bg-coral/15 text-paper"
                        : m.error
                        ? "border-coral/50 bg-ink-2 text-coral"
                        : "border-line bg-ink-2 text-paper/90"
                    }`}
                  >
                    {m.content || (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-mist">
                        <span className="h-1.5 w-1.5 animate-pulse bg-aqua" />
                        Thinking…
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* Starter prompts on fresh thread */}
              {messages.length === 1 && !streaming && (
                <div className="pt-2">
                  <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-mist/70">
                    Suggested Questions
                  </p>
                  <div className="space-y-1.5">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => sendMessage(q)}
                        className="flex w-full items-center justify-between border border-line bg-ink-2/60 px-3 py-2 text-left text-xs text-paper/80 transition-colors hover:border-coral/60 hover:text-paper"
                      >
                        <span>{q}</span>
                        <span className="font-mono text-[10px] text-coral">↗</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer / Composer */}
            <div className="border-t border-line bg-ink-2 p-3">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about services, pricing, AI..."
                  maxLength={1000}
                  disabled={streaming}
                  className="min-w-0 flex-1 border border-line bg-ink px-3 py-2 text-sm text-paper placeholder:text-mist/50 focus:border-coral focus:outline-none disabled:opacity-60"
                />
                {streaming ? (
                  <button
                    type="button"
                    onClick={stopStream}
                    className="border border-coral bg-coral/15 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-coral transition-colors hover:bg-coral hover:text-ink"
                  >
                    Stop
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="border border-coral bg-coral px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-paper disabled:opacity-40"
                  >
                    Send
                  </button>
                )}
              </form>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-mist/70">
                <span>Listen · Learn · Engage</span>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    goSection("contact");
                  }}
                  className="text-coral transition-colors hover:text-paper"
                >
                  Project Brief Form ↗
                </button>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Prominent animated yellow launcher */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close Ask LLE AI" : "Open Ask LLE AI"}
        animate={
          open || prm
            ? { y: 0 }
            : { y: [0, -5, 0] }
        }
        transition={
          open || prm
            ? { duration: 0.2 }
            : { duration: 2.2, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }
        }
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={`group relative flex items-center gap-3 overflow-hidden px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
          open
            ? "border border-line bg-ink-2/95 text-paper shadow-xl hover:border-coral"
            : "border border-[#fef08a] bg-[#facc15] text-ink shadow-[0_0_0_1px_rgba(15,16,19,0.25),0_12px_36px_rgba(250,204,21,0.42)] hover:bg-[#fde047] hover:shadow-[0_14px_44px_rgba(250,204,21,0.62)]"
        }`}
      >
        {/* Subtle periodic sheen sweep when closed */}
        {!open && !prm && (
          <motion.span
            aria-hidden="true"
            initial={{ x: "-140%" }}
            animate={{ x: "260%" }}
            transition={{
              duration: 1.15,
              repeat: Infinity,
              repeatDelay: 3.2,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
          />
        )}

        {/* Pulsing indicator dot */}
        <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
          {!open && !prm && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/55" />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              open ? "bg-coral" : "bg-ink"
            }`}
          />
        </span>

        <span className="relative">{open ? "Close" : "Ask LLE AI"}</span>

        <Asterisk
          className={`relative h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-90 ${
            open ? "text-coral" : "text-ink"
          }`}
        />
      </motion.button>
    </div>
  );
}
