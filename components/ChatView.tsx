
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { getAIResponse } from '../services/aiResponder';

const ChatView: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'frae',
      content: "Talk to me. What's on your mind?",
      timestamp: Date.now(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmedInput,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Trigger the fast AI responder
      const reply = await getAIResponse(trimmedInput);
      
      const fraeMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'frae',
        content: reply,
        timestamp: Date.now(),
      };
      
      setMessages(prev => [...prev, fraeMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: 'error-' + Date.now(),
        role: 'frae',
        content: "The connection is fading. Keep your composure.",
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full view-transition">
      <div 
        ref={scrollRef}
        className="flex-1 space-y-4 overflow-y-auto no-scrollbar pb-32 pt-2"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
          >
            <div 
              className={`max-w-[85%] px-5 py-4 rounded-3xl ${
                msg.role === 'user' 
                  ? 'bg-zinc-100 text-zinc-950 rounded-tr-sm font-semibold shadow-lg' 
                  : 'bg-zinc-900 text-zinc-200 rounded-tl-sm border border-zinc-800 shadow-sm'
              }`}
            >
              <p className="text-[15px] leading-relaxed">{msg.content}</p>
              <span className="text-[9px] mt-1 block opacity-40 uppercase tracking-tighter">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-zinc-900/50 text-zinc-500 px-5 py-4 rounded-3xl rounded-tl-sm border border-zinc-800/50">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-24 left-4 right-4 max-w-md mx-auto z-40">
        <div className="relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="w-full bg-zinc-900/80 border border-zinc-800 p-5 pr-16 rounded-[2rem] text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-700 backdrop-blur-md shadow-2xl transition-all placeholder:text-zinc-600"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2.5 top-2.5 bottom-2.5 w-12 flex items-center justify-center bg-zinc-100 text-zinc-950 rounded-full active:scale-90 transition-all disabled:opacity-30 disabled:grayscale"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor" strokeWidth="3">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
