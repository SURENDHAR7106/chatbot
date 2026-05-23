import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { getBotResponse, nowTime, type ChatMessage } from "@/lib/chatbot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rulebot — Rule-Based Chatbot" },
      { name: "description", content: "A simple rule-based chatbot built with pattern matching and if-else logic." },
    ],
  }),
  component: Index,
});

const SUGGESTIONS = ["hello", "tell me a joke", "what's the time", "12 * 8", "help"];

function Index() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "bot",
      text: "Hi! I'm Rulebot 🤖 — a chatbot powered by pure if-else logic. Try 'help' to see what I know.",
      time: nowTime(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", text, time: nowTime() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const reply = getBotResponse(text);
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "bot", text: reply, time: nowTime() }]);
      setTyping(false);
    }, 500 + Math.random() * 400);
  };

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-4 py-8"
      style={{ backgroundImage: "var(--gradient-bg)" }}
    >
      <div className="w-full max-w-2xl">
        <header className="flex items-center gap-3 mb-6">
          <div className="h-11 w-11 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Rulebot</h1>
            <p className="text-sm text-muted-foreground">Rule-based chatbot · pattern matching demo</p>
          </div>
        </header>

        <div className="rounded-3xl border border-border bg-muted/40 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col h-[70vh]">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2 items-end ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.role === "bot" && (
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div className={`max-w-[75%] ${m.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                  <div
                    className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-muted text-foreground rounded-bl-sm border border-border"
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[10px] text-muted-foreground px-1">{m.time}</span>
                </div>
                {m.role === "user" && (
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center shrink-0 border border-border">
                    <User className="h-4 w-4 text-foreground" />
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="flex gap-2 items-end">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="bg-muted border border-border px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border p-3 bg-background/40">
            <div className="flex flex-wrap gap-2 mb-3">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-xs px-3 py-1.5 rounded-full bg-muted text-muted-foreground border border-border hover:bg-primary/20 hover:text-foreground hover:border-primary/40 transition"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 bg-input/60 text-foreground placeholder:text-muted-foreground px-4 py-3 rounded-xl border border-border outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/30 transition"
              />
              <button
                type="submit"
                className="px-4 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition flex items-center gap-2 shadow-lg shadow-primary/30 disabled:opacity-50"
                disabled={!input.trim()}
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          Built with if-else statements & regex pattern matching · no AI involved
        </p>
      </div>
    </main>
  );
}
