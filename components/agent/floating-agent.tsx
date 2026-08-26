'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, X } from 'lucide-react';
import { useAgentStore } from '@/lib/store/agent-store';

export default function FloatingAgent() {
  const [isVisible, setIsVisible] = useState(false);
  const { isOpen, toggleAgent, questionsCount } = useAgentStore();
  const remaining = Math.max(0, 5 - questionsCount);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-2 sm:gap-3"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        >
          {/* Tooltip hint on hover when closed (desktop only) */}
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel border border-white/15 shadow-lg text-[11px] font-mono text-gray-300 pointer-events-none"
            >
              <Sparkles className="w-3 h-3 text-gray-400" />
              <span>Interview Agent</span>
              <span className="text-white font-bold">({remaining}/5)</span>
            </motion.div>
          )}

          {/* Floating Round Button */}
          <motion.button
            type="button"
            onClick={toggleAgent}
            aria-label="Toggle Interview Agent"
            className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#181a20] border-2 border-white/30 hover:border-white text-white shadow-2xl shadow-black/80 transition-all duration-300 cursor-pointer group"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
          >
            {/* Quota Badge Indicator */}
            <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] sm:min-w-[20px] h-4 sm:h-5 px-1 rounded-full bg-white text-[9px] sm:text-[10px] font-mono font-bold text-black shadow-md border border-[#0c0d10]">
              {remaining}
            </span>

            {/* Icon */}
            {isOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-200 group-hover:text-white transition-colors" />
            ) : (
              <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-gray-200 group-hover:text-white transition-colors" />
            )}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
