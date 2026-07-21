"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "¡Hola! Soy el asistente de Coquito. Pregúntame sobre sus propuestas, su trayectoria o cómo puedes sumarte a la campaña.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "Ups, hubo un problema. Intenta de nuevo en unos segundos." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Botón flotante */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#D62828] text-white shadow-lg shadow-red-900/30 flex items-center justify-center hover:brightness-110 transition-all"
        aria-label={isOpen ? "Cerrar chat" : "Abrir chat con Coquito"}
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 5.94 2 10.8c0 2.66 1.4 5.04 3.6 6.64V22l3.98-2.2c.78.14 1.6.2 2.42.2 5.52 0 10-3.94 10-8.8S17.52 2 12 2z" />
          </svg>
        )}
      </button>

      {/* Panel de chat */}
      <div
        className={`fixed bottom-24 right-5 z-50 w-[90vw] max-w-[360px] h-[70vh] max-h-[520px] bg-[#1A1712] rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="bg-[#A31515] text-white px-4 py-3 font-bold text-sm">
          Conoce a Coquito
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-3">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[80%] px-3 py-2 rounded-xl text-sm leading-snug ${
                m.role === "user"
                  ? "ml-auto bg-[#D62828] text-white"
                  : "mr-auto bg-white/10 text-white/90"
              }`}
            >
              {m.content}
            </div>
          ))}
          {loading && (
            <div className="mr-auto bg-white/10 text-white/60 px-3 py-2 rounded-xl text-sm">
              Escribiendo…
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="flex items-center gap-2 p-3 border-t border-white/10">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Escribe tu pregunta..."
            className="flex-1 bg-white/10 text-white text-sm rounded-lg px-3 py-2 outline-none placeholder:text-white/40"
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="bg-[#D62828] text-white rounded-lg px-3 py-2 text-sm font-semibold disabled:opacity-50"
          >
            Enviar
          </button>
        </div>
      </div>
    </>
  );
}