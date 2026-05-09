import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
// import { api } from "../lib/api";
import { Sparkles, Send, X, Cherry as CherryIcon } from "lucide-react";
// import axios from 'axios';



export default function Services() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "cherry", text: "Hi, I'm Cherry — your medical AI friend. Describe a symptom or situation and I'll suggest suitable medicines and next steps." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);
  // const api = axios.create({
  //   baseURL: 'http://localhost:5174/',
  // })

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);
    try {
      // const { data } = await api.post("/chat/cherry", { message: text });
      setMessages((m) => [...m, { role: "cherry", text: data.reply }]);
    } catch (e) {
      setMessages((m) => [...m, { role: "cherry", text: "Sorry, I couldn't process that right now." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[540px] max-h-[75vh] rounded-2xl overflow-hidden shadow-2xl border border-border bg-card flex flex-col"
            data-testid="cherry-chat-window"
          >
            <div className="px-4 py-3 flex items-center justify-between" style={{ background: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))" }}>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 grid place-items-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <div className="font-display font-bold">Cherry</div>
                  <div className="text-[11px] opacity-90">Your Medical AI Friend</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="w-8 h-8 grid place-items-center rounded-full hover:bg-white/20 transition-colors" data-testid="cherry-close-btn">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-background/50">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-secondary/30 text-foreground rounded-bl-sm border border-secondary/40"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-2xl bg-secondary/30 border border-secondary/40 text-sm flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-accent animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: "0.1s" }} />
                    <span className="w-2 h-2 rounded-full bg-accent animate-bounce" style={{ animationDelay: "0.2s" }} />
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 border-t border-border bg-card">
              <div className="flex gap-2 items-end">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                  placeholder="Ask Cherry about symptoms or medicine..."
                  rows={1}
                  className="flex-1 resize-none bg-muted/60 border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/60 max-h-24"
                  data-testid="cherry-input"
                />
                <button
                  onClick={send}
                  disabled={loading || !input.trim()}
                  className="w-10 h-10 rounded-xl grid place-items-center text-accent-foreground transition-all disabled:opacity-40"
                  style={{ background: "hsl(var(--accent))" }}
                  data-testid="cherry-send-btn"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="text-[10px] text-muted-foreground mt-1.5 px-1">Cherry may be inaccurate. Always verify with the attending doctor.</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full grid place-items-center text-white shadow-lg cherry-glow hover:scale-105 transition-transform"
        style={{ background: "hsl(var(--accent))" }}
        data-testid="cherry-toggle-btn"
        aria-label="Open Cherry"
      >
        <CherryIcon className="w-6 h-6" />
      </button>
    </>
  );
}
