/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, Trash2, Github, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { cn } from './lib/utils';

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', parts: [{ text: input }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          history: messages,
        }),
      });

      if (!response.ok) throw new Error('API Error');
      
      const data = await response.json();
      const modelMessage: Message = { role: 'model', parts: [{ text: data.text }] };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = { 
        role: 'model', 
        parts: [{ text: "I'm sorry, I encountered an error. Please try again later." }] 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => {
    setMessages([]);
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white font-sans selection:bg-orange-500/30 overflow-x-hidden">
      {/* Sophisticated AI Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Deep Gradient Base */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-[#020205] to-[#020205]" />
        
        {/* Crystalline Grid */}
        <div 
          className="absolute inset-0 opacity-[0.05]" 
          style={{ 
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)'
          }} 
        />

        {/* Animated Scanning Line */}
        <motion.div 
          animate={{ top: ['-10%', '110%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/20 to-transparent z-10"
        />
        
        {/* Neural Network Blobs */}
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[10%] left-[10%] w-[600px] h-[600px] bg-orange-600/15 rounded-full blur-[140px]"
        />

        {/* Static Grain Texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#020205]/40 backdrop-blur-2xl">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-semibold tracking-tight text-lg">Creative Companion</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={clearHistory}
              className="p-2 text-white/50 hover:text-white transition-colors"
              title="Clear History"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <div className="h-4 w-px bg-white/10" />
            <a href="#" className="p-2 text-white/50 hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 max-w-4xl mx-auto px-6">
        {messages.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
              <Cpu className="w-10 h-10 text-orange-500" />
            </div>
            <h2 className="text-4xl font-bold mb-4 tracking-tighter">How can I help you today?</h2>
            <p className="text-white/40 max-w-md text-lg leading-relaxed">
              Your AI partner for ideation, drafting, and problem solving. Powered by Gemini.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 w-full">
              {[
                "Write a poem about neon lights",
                "Debug this Python script",
                "Explain quantum computing"
              ].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    setInput(suggestion);
                  }}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 text-left hover:bg-white/10 hover:border-white/20 transition-all text-sm text-white/70"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <div className="space-y-8" ref={scrollRef}>
          <AnimatePresence mode="popLayout">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "flex gap-4 p-6 rounded-2xl border transition-all relative overflow-hidden group",
                  msg.role === 'user' 
                    ? "bg-white/[0.03] border-white/10 ml-12 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.02)]" 
                    : "bg-orange-500/[0.03] border-orange-500/10 mr-12 backdrop-blur-md shadow-[0_0_20px_rgba(249,115,22,0.02)]"
                )}
              >
                {/* Subtle Inner Glow */}
                <div className={cn(
                  "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000",
                  msg.role === 'user'
                    ? "bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.05),transparent_40%)]"
                    : "bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.05),transparent_40%)]"
                )} />

                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shrink-0 relative z-10",
                  msg.role === 'user' ? "bg-white/10" : "bg-orange-600 shadow-lg shadow-orange-600/20"
                )}>
                  {msg.role === 'user' ? <User className="w-5 h-5 text-white/70" /> : <Bot className="w-5 h-5 text-white" />}
                </div>
                <div className="flex-1 space-y-2 min-w-0 relative z-10">
                  <div className="font-medium text-[10px] uppercase tracking-[0.2em] opacity-30">
                    {msg.role === 'user' ? 'Direct Input' : 'Core Response'}
                  </div>
                  <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-black/50 prose-pre:border prose-pre:border-white/5 prose-pre:backdrop-blur-sm">
                    <ReactMarkdown>
                      {msg.parts[0].text}
                    </ReactMarkdown>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-4 p-6 rounded-2xl bg-orange-500/5 border border-orange-500/10 mr-12"
            >
              <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center animate-pulse">
                <Bot className="w-5 h-5" />
              </div>
              <div className="flex-1 space-y-4">
                <div className="h-2 w-24 bg-white/10 rounded animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 w-full bg-white/5 rounded animate-pulse" />
                  <div className="h-4 w-3/4 bg-white/5 rounded animate-pulse" />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#050505] via-[#050505] to-transparent">
        <form 
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-blue-600 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-1000 group-hover:duration-200" />
          <div className="relative bg-[#0c0c0c] border border-white/10 rounded-xl flex items-center gap-2 pr-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message your creative companion..."
              className="w-full bg-transparent border-none focus:ring-0 px-6 py-4 outline-none text-white placeholder:text-white/20"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-3 bg-white text-black rounded-lg disabled:opacity-30 disabled:hover:scale-100 hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-[10px] text-center mt-3 text-white/20 uppercase tracking-widest">
            Gemini may provide inaccurate info, including about people, so double-check its responses.
          </p>
        </form>
      </div>
    </div>
  );
}

