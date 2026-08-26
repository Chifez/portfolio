'use client';

import { motion } from 'framer-motion';
import { Bot, ArrowRight } from 'lucide-react';
import { useAgentStore } from '@/lib/store/agent-store';

export default function HeroAgentTrigger() {
  const { openAgent, questionsCount } = useAgentStore();
  const remaining = Math.max(0, 5 - questionsCount);

  return (
    <div className="flex flex-col items-center justify-center my-4 sm:my-6">
      <motion.button
        type="button"
        onClick={() => openAgent()}
        className="group relative inline-flex items-center gap-2.5 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full glass-panel border border-white/20 hover:border-white/40 transition-all duration-300 shadow-lg shadow-black/40 whitespace-nowrap"
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {/* Status dot */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>

        <Bot className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-gray-300 group-hover:text-white transition-colors" />

        <span className="text-xs sm:text-sm font-semibold tracking-wide text-gray-200 group-hover:text-white transition-colors">
          Ask my AI Agent about me
        </span>

        <span className="hidden sm:inline-flex items-center text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-gray-300">
          {remaining > 0 ? `${remaining}/5 left` : 'Interview'}
        </span>

        <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
      </motion.button>
    </div>
  );
}
