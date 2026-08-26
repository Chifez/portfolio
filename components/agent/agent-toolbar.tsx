'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  X,
  Send,
  RotateCcw,
  Sparkles,
  Mail,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { useAgentStore } from '@/lib/store/agent-store';
import { MAX_AGENT_CHARACTERS, MAX_AGENT_QUESTIONS } from '@/lib/agent/engine';
import { EMMANUEL_PROFILE } from '@/lib/agent/data-source';
import { toast } from 'sonner';

export default function AgentToolbar() {
  const {
    isOpen,
    closeAgent,
    messages,
    questionsCount,
    isTyping,
    activeInput,
    setInput,
    sendMessage,
    handleChipClick,
    resetSession,
    hasExhaustedQuota,
  } = useAgentStore();

  const [copied, setCopied] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const remainingQuestions = Math.max(0, MAX_AGENT_QUESTIONS - questionsCount);
  const charLength = activeInput.length;
  const isNearCharLimit = charLength >= MAX_AGENT_CHARACTERS - 20;

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input when opened (desktop only to prevent sudden mobile keyboard jump)
  useEffect(() => {
    if (isOpen && !hasExhaustedQuota && typeof window !== 'undefined' && window.innerWidth > 768) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen, hasExhaustedQuota]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeAgent();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeAgent]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInput.trim() || isTyping || hasExhaustedQuota) return;
    sendMessage();
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMMANUEL_PROFILE.email);
    setCopied(true);
    toast.success('Email copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  // Format response text with bold, bullets, and linebreaks
  const renderFormattedText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      if (line.trim().startsWith('•') || line.trim().startsWith('-') || /^\d+\./.test(line.trim())) {
        return (
          <p key={idx} className="my-1.5 pl-2 border-l-2 border-white/20 text-gray-200">
            {formatBold(line)}
          </p>
        );
      }
      return (
        <p key={idx} className="mb-2 leading-relaxed">
          {formatBold(line)}
        </p>
      );
    });
  };

  const formatBold = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="text-white font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-end justify-center sm:justify-end p-0 sm:p-4 md:p-6">
          {/* Backdrop for mobile and desktop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAgent}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm pointer-events-auto sm:bg-black/30"
          />

          {/* Floating Toolbar Window / Mobile Bottom Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            className="relative pointer-events-auto w-full sm:w-[420px] md:w-[450px] h-[82vh] sm:h-[500px] max-h-[calc(100dvh-2rem)] flex flex-col rounded-t-2xl sm:rounded-2xl border border-white/15 shadow-2xl overflow-hidden bg-[#111318]"
          >
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#161922] flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-white/10 border border-white/15">
                  <Bot className="w-4 h-4 text-gray-200" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-[#161922]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                      Emmanuel AI
                    </h3>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/10 text-gray-300 border border-white/15">
                      Digital Twin
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-mono">
                    {hasExhaustedQuota
                      ? 'Quota reached • Connect via email'
                      : `Questions: ${questionsCount}/${MAX_AGENT_QUESTIONS} used`}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetSession}
                  title="Reset conversation"
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={closeAgent}
                  title="Close toolbar"
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quota Progress Line */}
            <div className="w-full bg-gray-900 h-0.5 flex-shrink-0">
              <div
                className="h-full bg-white/60 transition-all duration-500"
                style={{ width: `${(questionsCount / MAX_AGENT_QUESTIONS) * 100}%` }}
              />
            </div>

            {/* Messages Chat Area */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5 text-xs sm:text-sm">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10px] font-mono text-gray-500 mb-1 px-1">
                    {msg.sender === 'user' ? 'You' : 'Emmanuel AI'}
                  </span>

                  <div
                    className={`max-w-[92%] sm:max-w-[90%] rounded-2xl p-3 sm:p-3.5 ${
                      msg.sender === 'user'
                        ? 'bg-white text-black font-medium rounded-br-none shadow-md'
                        : msg.isQuotaWarning
                        ? 'bg-amber-950/30 border border-amber-500/30 text-gray-200 rounded-bl-none'
                        : 'bg-[#1a1d26] border border-white/10 text-gray-200 rounded-bl-none shadow-md'
                    }`}
                  >
                    {renderFormattedText(msg.text)}

                    {/* Action Chips */}
                    {msg.chips && msg.chips.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-1.5">
                        {msg.chips.map((chip, chipIdx) => (
                          <button
                            key={chipIdx}
                            type="button"
                            onClick={() => handleChipClick(chip)}
                            className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-gray-300 hover:text-white transition-all active:scale-95"
                          >
                            <span>{chip.label}</span>
                            {chip.action === 'link' && <ExternalLink className="w-2.5 h-2.5 text-gray-400" />}
                            {chip.action === 'email' && <Mail className="w-2.5 h-2.5 text-gray-400" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing state */}
              {isTyping && (
                <div className="flex items-center gap-2 text-gray-400 text-xs font-mono py-1">
                  <Bot className="w-3.5 h-3.5 animate-spin" />
                  <span>Emmanuel AI is typing...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quota Limit Reached Banner & Email Callout */}
            {hasExhaustedQuota && (
              <div className="px-3.5 sm:px-4 py-3 bg-[#181b24] border-t border-white/10 flex flex-col gap-2 flex-shrink-0">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-gray-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-gray-400" />
                    Interview quota reached (5/5 questions).
                  </span>
                  <button
                    type="button"
                    onClick={resetSession}
                    className="text-[10px] underline text-gray-400 hover:text-white"
                  >
                    Reset
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${EMMANUEL_PROFILE.email}?subject=Hiring%20Inquiry%20from%20Portfolio`}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white text-black font-semibold text-xs hover:bg-gray-200 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send Email to Emmanuel</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-200 text-xs transition-colors"
                    title="Copy email address"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Input Toolbar */}
            {!hasExhaustedQuota && (
              <form
                onSubmit={handleSubmit}
                className="p-2.5 sm:p-3 border-t border-white/10 bg-[#161922] flex flex-col gap-1.5 sm:gap-2 flex-shrink-0"
              >
                <div className="relative flex items-center">
                  <input
                    ref={inputRef}
                    type="text"
                    value={activeInput}
                    onChange={(e) => setInput(e.target.value)}
                    maxLength={MAX_AGENT_CHARACTERS}
                    placeholder="Ask about experience, skills, projects..."
                    disabled={isTyping || hasExhaustedQuota}
                    className="w-full bg-[#1e222d] text-white placeholder-gray-500 text-xs sm:text-sm rounded-xl pl-3 pr-20 py-2.5 border border-white/10 focus:border-white/40 focus:outline-none transition-colors disabled:opacity-50"
                  />

                  {/* Character Counter & Send Button */}
                  <div className="absolute right-2 flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono ${
                        isNearCharLimit ? 'text-rose-400 font-bold' : 'text-gray-400'
                      }`}
                    >
                      {charLength}/{MAX_AGENT_CHARACTERS}
                    </span>

                    <button
                      type="submit"
                      disabled={!activeInput.trim() || isTyping || hasExhaustedQuota}
                      className="p-1.5 rounded-lg bg-white text-black hover:bg-gray-200 disabled:opacity-30 transition-all active:scale-95"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 px-1">
                  <span>Press Enter to send</span>
                  <span>Max 200 chars • 5 Qs quota</span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
