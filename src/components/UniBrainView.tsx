import React, { useState, useRef, useEffect, useId } from 'react';
import { motion } from 'motion/react';
import { Send, Trash2, Copy, Check } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

const GENERIC_AI_RESPONSES = [
  "Hello! I am UniBrain, your intelligent academic and productivity assistant. I'm currently running in preview mode while my advanced neural engines are preparing. How can I help you organize your tasks or optimize your study schedule today?",
  "That is a wonderful question! While my full AI neural core is still spinning up, I can help you stay organized across your calendars, targets, and task groups here in UniWork.",
  "I've noted that down! Remember to check your Targets tab to keep track of your weekly and monthly academic goals.",
  "Processing your request... Everything is looking great in your UniWork workspace today. Let me know if you need help scheduling any new tasks!"
];

const BRAIN_PATHS = [
  'M15.5 13a3.5 3.5 0 0 0 -3.5 3.5v1a3.5 3.5 0 0 0 7 0v-1.8',
  'M8.5 13a3.5 3.5 0 0 1 3.5 3.5v1a3.5 3.5 0 0 1 -7 0v-1.8',
  'M17.5 16a3.5 3.5 0 0 0 0 -7h-.5',
  'M19 9.3v-2.8a3.5 3.5 0 0 0 -7 0',
  'M6.5 16a3.5 3.5 0 0 1 0 -7h.5',
  'M5 9.3v-2.8a3.5 3.5 0 0 1 7 0v10',
];

function UniBrainHeaderLogo({ id }: { id: string }) {
  const grad = `ub-grad-${id}`;
  const cut = `ub-cut-${id}`;
  const shape = `ub-shape-${id}`;
  const blur = `ub-blur-${id}`;
  const logo = `ub-logo-${id}`;

  return (
    <svg
      className="h-10 md:h-12 w-auto max-w-[280px]"
      viewBox="0 0 1200 200"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="UniBrain"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={grad} gradientUnits="userSpaceOnUse" cx="379.13" cy="100" r="450">
          <stop offset="0" stopColor="#FF28AF" />
          <stop offset="0.333" stopColor="#9B2DFF" />
          <stop offset="0.666" stopColor="#00EBFF" />
          <stop offset="1" stopColor="#00EBFF" />
        </radialGradient>

        <g id={logo} transform="translate(40 20)">
          <g transform="scale(2.2)" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {BRAIN_PATHS.map((d) => <path key={d} d={d} />)}
          </g>
          <text x="110" y="58" fontFamily="'Open Sauce One','Inter',sans-serif"
                fontWeight="600" fontSize="56" letterSpacing="-2.5">UniBrain</text>
        </g>

        <mask id={cut} maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="200">
          <rect width="1200" height="200" fill="#fff" />
          <use href={`#${logo}`} stroke="#000" fill="#000" />
        </mask>

        <mask id={shape} maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="200">
          <rect width="1200" height="200" fill="#000" />
          <use href={`#${logo}`} stroke="#fff" fill="#fff" />
        </mask>

        <filter id={blur} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <rect width="1200" height="200" fill={`url(#${grad})`} />
      <g opacity="1" filter={`url(#${blur})`}>
        <rect width="1200" height="200" fill={`url(#${grad})`} mask={`url(#${shape})`} />
      </g>
      <rect width="1200" height="200" className="fill-white dark:fill-[#070A11]" mask={`url(#${cut})`} />
    </svg>
  );
}

function SmallBrainIcon({ className = "w-5 h-5" }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  const grad = `small-brain-${id}`;
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id={grad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF28AF" />
          <stop offset="50%" stopColor="#9B2DFF" />
          <stop offset="100%" stopColor="#00EBFF" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${grad})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {BRAIN_PATHS.map((d, i) => <path key={i} d={d} />)}
      </g>
    </svg>
  );
}

export default function UniBrainView() {
  const headerId = useId().replace(/:/g, '');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'msg-init', sender: 'ai', text: "Hello! I am UniBrain, your intelligent academic and productivity assistant. Ask me anything about your studies, schedule, or workspace!" }
  ]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, isGenerating]);
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 128) + 'px';
    }
  }, [input]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || isGenerating) return;
    setMessages((prev) => [...prev, { id: `user-${Date.now()}`, sender: 'user', text: text.trim() }]);
    if (!textToSend) setInput('');
    setIsGenerating(true);
    const fullResponse = GENERIC_AI_RESPONSES[Math.floor(Math.random() * GENERIC_AI_RESPONSES.length)];
    const aiMsgId = `ai-${Date.now()}`;
    setMessages((prev) => [...prev, { id: aiMsgId, sender: 'ai', text: '' }]);
    let charIndex = 0;
    const interval = setInterval(() => {
      if (charIndex <= fullResponse.length) {
        setMessages((prev) => prev.map((m) => (m.id === aiMsgId ? { ...m, text: fullResponse.slice(0, charIndex) } : m)));
        charIndex += 2;
      } else {
        clearInterval(interval);
        setIsGenerating(false);
      }
    }, 20);
  };

  const handleClearChat = () => {
    setMessages([{ id: `msg-${Date.now()}`, sender: 'ai', text: "Chat cleared! How can UniBrain assist you today?" }]);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 dark:bg-[#070A11] text-slate-800 dark:text-slate-100 select-none overflow-hidden font-sans transition-colors duration-200">
      {/* Top Header Bar with Logo & Light/Dark Support */}
      <div className="h-20 flex-shrink-0 flex items-center justify-between px-4 md:px-8 border-b border-slate-200 dark:border-slate-800/60 bg-white dark:bg-[#070A11] transition-colors duration-200">
        <UniBrainHeaderLogo id={headerId} />

        <button type="button" onClick={handleClearChat}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-900/80 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white text-xs font-medium border border-slate-200 dark:border-slate-700/60 backdrop-blur-sm transition cursor-pointer shadow-xs">
          <Trash2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Clear Chat</span>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-12 lg:px-24 space-y-6">
        {messages.map((msg) => {
          const isAi = msg.sender === 'ai';
          return (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}
              className={`flex items-start gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}>
              {isAi && (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF28AF] via-[#9B2DFF] to-[#00EBFF] p-0.5 shrink-0 shadow-md shadow-purple-500/20 mt-1">
                  <div className="w-full h-full bg-white dark:bg-[#0B0F17] rounded-[10px] flex items-center justify-center transition-colors">
                    <SmallBrainIcon className="w-5 h-5" />
                  </div>
                </div>
              )}
              {isAi ? (
                <div className="group relative max-w-2xl py-2 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                  <div className="whitespace-pre-wrap break-words">{msg.text}</div>
                  {msg.text && (
                    <div className="mt-2 flex items-center gap-1">
                      <button type="button" onClick={() => handleCopy(msg.id, msg.text)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 rounded flex items-center gap-1 cursor-pointer py-0.5 px-1 bg-slate-200 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700/50">
                        {copiedId === msg.id ? (<><Check className="w-3 h-3 text-emerald-500" /><span className="text-emerald-500">Copied</span></>) : (<><Copy className="w-3 h-3" /><span>Copy</span></>)}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="max-w-xl rounded-2xl px-4 py-3 text-sm leading-relaxed bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-900/20">
                  <div className="whitespace-pre-wrap break-words">{msg.text}</div>
                </div>
              )}
            </motion.div>
          );
        })}
        {isGenerating && messages[messages.length - 1]?.text === '' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-3 justify-start">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF28AF] via-[#9B2DFF] to-[#00EBFF] p-0.5 shrink-0 shadow-md shadow-purple-500/20 mt-1">
              <div className="w-full h-full bg-white dark:bg-[#0B0F17] rounded-[10px] flex items-center justify-center transition-colors">
                <SmallBrainIcon className="w-5 h-5 animate-pulse" />
              </div>
            </div>
            <div className="py-2 text-slate-500 dark:text-slate-400 text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF28AF] animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-[#9B2DFF] animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 rounded-full bg-[#00EBFF] animate-bounce" style={{ animationDelay: '300ms' }} />
              <span className="ml-1">UniBrain is thinking...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="p-4 md:p-6 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 flex-shrink-0 transition-colors">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="relative flex items-end bg-slate-100 dark:bg-[#131B2E] border border-slate-300 dark:border-slate-700/80 focus-within:border-purple-500/60 rounded-2xl shadow-xl transition-all overflow-hidden">
            <textarea ref={textareaRef} rows={1} value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
              placeholder="Ask UniBrain anything about your studies, tasks, or workspace..."
              className="flex-1 bg-transparent px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none resize-none max-h-32 overflow-y-auto"
              style={{ fieldSizing: 'content' } as any} />
            <div className="px-3 py-2 flex items-center gap-2 shrink-0">
              <button type="submit" disabled={!input.trim() || isGenerating}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer ${input.trim() && !isGenerating ? 'bg-gradient-to-tr from-[#FF28AF] via-[#9B2DFF] to-[#00EBFF] text-white shadow-lg shadow-purple-500/30 hover:scale-105 active:scale-95' : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'}`}>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}