import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

function sessionKey() {
  let s = localStorage.getItem("gt_chat_session");
  if (!s) {
    s = `web_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem("gt_chat_session", s);
  }
  return s;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "¡Hola! Soy el asistente de Glass Talleres. Puedo ayudarte con precios, tiempos, aseguradoras o pedirte cita. ¿En qué te ayudo?",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);
  const session = useRef(sessionKey());

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  const send = async () => {
    const msg = input.trim();
    if (!msg || loading) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: msg }, { role: "assistant", content: "" }]);
    setLoading(true);
    try {
      const res = await fetch(`${API}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: session.current, message: msg }),
      });
      if (!res.ok || !res.body) throw new Error("stream error");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        buffer = parts.pop() || "";
        for (const p of parts) {
          const line = p.replace(/^data:\s?/, "").trim();
          if (!line) continue;
          try {
            const evt = JSON.parse(line);
            if (evt.delta) {
              setMessages((m) => {
                const copy = [...m];
                copy[copy.length - 1] = { role: "assistant", content: copy[copy.length - 1].content + evt.delta };
                return copy;
              });
            }
          } catch (e) {
            // ignore malformed sse chunks
          }
        }
      }
    } catch (e) {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = {
          role: "assistant",
          content: "Ha habido un problema conectando. Prueba por WhatsApp: wa.me/34900000000",
        };
        return copy;
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        data-testid="chat-toggle"
        aria-label="Abrir chat"
        className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-40 h-14 pl-5 pr-6 rounded-full bg-white text-black flex items-center gap-2.5 shadow-2xl shadow-black/50 hover:bg-brand hover:text-white transition-colors group"
      >
        <span className="relative inline-flex w-2 h-2">
          <span className="absolute inset-0 rounded-full bg-brand animate-ping opacity-70" />
          <span className="relative inline-flex rounded-full w-2 h-2 bg-brand" />
        </span>
        <Sparkles className="w-4 h-4" strokeWidth={1.6} />
        <span className="text-sm font-semibold tracking-tight">Pregunta al asistente</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed z-50 bottom-24 right-4 md:right-8 w-[calc(100vw-2rem)] md:w-[400px] max-h-[70vh] glass rounded-3xl overflow-hidden border border-white/10 flex flex-col"
            data-testid="chat-panel"
          >
            <div className="p-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[10px] tracking-widest uppercase text-brand font-semibold">Glass Assistant</div>
                <div className="font-display font-bold text-lg mt-0.5">¿En qué te ayudo?</div>
              </div>
              <button onClick={() => setOpen(false)} className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center" aria-label="Cerrar chat" data-testid="chat-close">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div ref={listRef} className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`} data-testid={`chat-msg-${i}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-brand text-white rounded-br-sm"
                        : "bg-white/5 border border-white/10 text-white/90 rounded-bl-sm"
                    }`}
                  >
                    {m.content || (loading ? <span className="opacity-60">Escribiendo…</span> : null)}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-white/10 flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                data-testid="chat-input"
                placeholder="Escribe tu pregunta…"
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white outline-none focus:border-brand"
              />
              <button
                onClick={send}
                disabled={loading || !input.trim()}
                data-testid="chat-send"
                aria-label="Enviar mensaje"
                className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
