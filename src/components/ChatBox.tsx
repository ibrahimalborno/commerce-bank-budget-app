import { type FormEvent, useEffect, useRef, useState } from "react";
import { LuArrowUp } from "react-icons/lu";

interface Message {
  sender: "user" | "ai";
  text: string;
  failed?: boolean;
}

const suggestions = [
  "How do I start a monthly budget?",
  "What is the 50/30/20 rule?",
  "How big should an emergency fund be?",
  "How do savings bonds work?",
];

export default function ChatBox({ firstQuestion }: { firstQuestion?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(firstQuestion ?? "");
  const [loading, setLoading] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 0) {
      logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
    }
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const prompt = text.trim();
    if (!prompt || loading) return;

    setMessages((prev) => [...prev, { sender: "user", text: prompt }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      if (!res.ok) throw new Error(`Chat request failed: ${res.status}`);
      const data = await res.json();
      setMessages((prev) => [...prev, { sender: "ai", text: data.response }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "I couldn't connect just now. Please try your question again in a moment.",
          failed: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
      <div className="min-w-0">
        <h2 className="mb-3 text-lg tracking-normal">Good first questions</h2>
        <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              disabled={loading}
              onClick={() => sendMessage(s)}
              className="border-ink-line hover:bg-ink-2 min-h-14 shrink-0 rounded-2xl border px-4 py-2 text-left font-semibold disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-ink-2 flex h-[calc(100dvh-33rem)] min-h-72 min-w-0 flex-col rounded-[2rem] lg:h-[calc(100dvh-21rem)] lg:min-h-96">
        <div
          ref={logRef}
          role="log"
          className="flex flex-1 flex-col gap-3 overflow-y-auto p-5 sm:p-7"
        >
          {messages.length === 0 && (
            <p className="text-haze m-auto max-w-sm text-center text-lg">
              Ask about budgeting, saving, banking or bonds. No question is too
              basic.
            </p>
          )}
          {messages.map((m, i) => (
            <p
              key={i}
              className={`max-w-[88%] rounded-3xl px-5 py-3 whitespace-pre-wrap sm:max-w-[75%] ${
                m.sender === "user"
                  ? "bg-signal text-ink self-end"
                  : m.failed
                    ? "border-coral text-coral self-start border"
                    : "bg-paper text-ink self-start"
              }`}
            >
              {m.text}
            </p>
          ))}
          {loading && <p className="text-haze self-start">Thinking…</p>}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2 p-3 sm:p-5">
          <input
            className="field field-dark !rounded-full"
            aria-label="Your question"
            placeholder="Ask about money"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-signal"
            disabled={loading || !input.trim()}
          >
            <LuArrowUp size={20} aria-hidden />
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
