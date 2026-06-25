import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import ReactMarkdown from "react-markdown";

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const send = async () => {
    const t = input.trim();
    if (!t || status === "streaming" || status === "submitted") return;
    setInput("");
    await sendMessage({ text: t });
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[color:var(--cyan)] text-[color:var(--primary-foreground)] flex items-center justify-center glow-cyan hover:scale-110 transition"
        aria-label="Chatbot"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[min(380px,calc(100vw-2rem))] h-[520px] glass rounded-2xl flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-border flex items-center gap-2">
              <Bot size={18} className="text-[color:var(--cyan)]" />
              <div>
                <div className="text-sm font-semibold">ClimateVerse Assistant</div>
                <div className="text-[10px] text-muted-foreground">Powered by Lovable AI</div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
              {messages.length === 0 && (
                <div className="text-muted-foreground text-xs space-y-2">
                  <p>Ask me anything — try:</p>
                  <ul className="space-y-1 list-disc list-inside">
                    <li>"What's the heat outlook for Rajasthan?"</li>
                    <li>"Explain the History Match feature"</li>
                    <li>"How does the What-If simulator work?"</li>
                  </ul>
                </div>
              )}
              {messages.map((m) => {
                const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
                const isUser = m.role === "user";
                return (
                  <div key={m.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[85%] rounded-xl px-3 py-2 ${isUser ? "bg-[color:var(--cyan)] text-[color:var(--primary-foreground)]" : "bg-secondary"}`}>
                      <div className="prose prose-sm prose-invert max-w-none [&_p]:my-1 [&_ul]:my-1">
                        <ReactMarkdown>{text}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                );
              })}
              {(status === "streaming" || status === "submitted") && (
                <div className="text-xs text-muted-foreground animate-pulse">Thinking…</div>
              )}
            </div>

            <div className="border-t border-border p-2 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about climate, dashboards, features…"
                className="flex-1 bg-background/50 rounded-lg px-3 py-2 text-sm outline-none border border-border focus:border-[color:var(--cyan)]"
              />
              <button
                onClick={send}
                disabled={!input.trim() || status === "streaming" || status === "submitted"}
                className="px-3 rounded-lg bg-[color:var(--cyan)] text-[color:var(--primary-foreground)] disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
