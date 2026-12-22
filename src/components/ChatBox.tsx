import { type FormEvent, useEffect, useRef, useState } from "react";
import { LuSend } from "react-icons/lu";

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
    <section className="panel flex h-[calc(100dvh-20rem)] min-h-96 flex-col !p-0 lg:h-[calc(100dvh-13rem)]">
      <div
        ref={logRef}
        className="flex flex-1 flex-col gap-3 overflow-y-auto p-5 sm:p-6"
        role="log"
      >
        {messages.length === 0 && (
          <div className="m-auto max-w-lg py-4 text-center">
            <img
              src="/robothead.png"
              alt=""
              className="mx-auto hidden h-28 w-auto sm:block"
            />
            <h2 className="text-2xl sm:mt-4">What would you like to learn?</h2>
            <p className="text-body mt-1">
              Ask about budgeting, saving, banking or bonds.
            </p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="border-line hover:border-ink hover:bg-mint-soft min-h-14 rounded-xl border px-4 py-2 text-left font-semibold"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <p
            key={i}
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 whitespace-pre-wrap sm:max-w-[70%] ${
              m.sender === "user"
                ? "bg-ink self-end text-white"
                : m.failed
                  ? "text-bad self-start bg-[#fdecea]"
                  : "bg-ground self-start"
            }`}
          >
            {m.text}
          </p>
        ))}
        {loading && (
          <p className="text-body self-start">AI Teacher is typing…</p>
        )}
      </div>
      <form
        onSubmit={handleSubmit}
        className="border-line flex gap-2 border-t p-3 sm:p-4"
      >
        <input
          className="field"
          aria-label="Your question"
          placeholder="Ask about budgeting or bonds"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="btn btn-ink"
          disabled={loading || !input.trim()}
        >
          <LuSend size={18} aria-hidden />
          Send
        </button>
      </form>
    </section>
  );
}
