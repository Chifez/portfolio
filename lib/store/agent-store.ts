'use client';

import { create } from 'zustand';
import { AgentMessage, AgentActionChip } from '@/lib/validations/agent';
import { processAgentQuery, MAX_AGENT_CHARACTERS, MAX_AGENT_QUESTIONS } from '@/lib/agent/engine';

interface AgentState {
  isOpen: boolean;
  messages: AgentMessage[];
  questionsCount: number;
  isTyping: boolean;
  activeInput: string;
  hasExhaustedQuota: boolean;

  // Actions
  openAgent: (initialPrompt?: string) => void;
  closeAgent: () => void;
  toggleAgent: () => void;
  setInput: (value: string) => void;
  sendMessage: (customText?: string) => Promise<void>;
  handleChipClick: (chip: AgentActionChip) => void;
  resetSession: () => void;
}

const INITIAL_GREETING: AgentMessage = {
  id: 'greeting',
  sender: 'agent',
  text: "Hello! I am Emmanuel's AI Digital Twin. I can share details about his 3+ years of frontend & fullstack engineering, his work at ClassroomIO (AI grading, CLI tools), his Next.js & Svelte apps, or his tech stack. What would you like to know?",
  timestamp: Date.now(),
  chips: [
    { label: '⚡ Why hire Emmanuel?', action: 'ask', payload: 'Why should we hire Emmanuel?' },
    { label: '💼 ClassroomIO Impact', action: 'ask', payload: 'Tell me about your work at ClassroomIO' },
    { label: '🛠️ Core Tech Stack', action: 'ask', payload: 'What is your core tech stack?' },
    { label: '🚀 AI & GenUI Projects', action: 'ask', payload: 'Tell me about AssignGPT and your AI projects' },
  ],
};

export const useAgentStore = create<AgentState>((set, get) => ({
  isOpen: false,
  messages: [INITIAL_GREETING],
  questionsCount: 0,
  isTyping: false,
  activeInput: '',
  hasExhaustedQuota: false,

  openAgent: (initialPrompt?: string) => {
    set({ isOpen: true });
    if (initialPrompt && initialPrompt.trim()) {
      get().setInput(initialPrompt);
      // Auto-send if prompt is provided
      setTimeout(() => {
        get().sendMessage(initialPrompt);
      }, 150);
    }
  },

  closeAgent: () => {
    set({ isOpen: false });
  },

  toggleAgent: () => {
    set((state) => ({ isOpen: !state.isOpen }));
  },

  setInput: (value: string) => {
    // Truncate to maximum characters
    const trimmed = value.slice(0, MAX_AGENT_CHARACTERS);
    set({ activeInput: trimmed });
  },

  sendMessage: async (customText?: string) => {
    const { activeInput, isTyping, questionsCount, messages, hasExhaustedQuota } = get();
    const query = (customText || activeInput).trim();

    if (!query || isTyping) return;

    if (questionsCount >= MAX_AGENT_QUESTIONS || hasExhaustedQuota) {
      // Re-trigger quota warning card
      const quotaWarningMessage: AgentMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: `You have reached the maximum ${MAX_AGENT_QUESTIONS}-question limit for the initial interview. Please connect directly with Emmanuel via email at nwosuifeanyiemmanuel01@gmail.com!`,
        timestamp: Date.now(),
        chips: [
          { label: '📧 Email Emmanuel Now', action: 'email', payload: 'mailto:nwosuifeanyiemmanuel01@gmail.com?subject=Interview%20Inquiry' },
          { label: '📝 Contact Section', action: 'scroll', payload: 'contact' },
        ],
        isQuotaWarning: true,
      };

      set({
        messages: [...messages, quotaWarningMessage],
        activeInput: '',
        hasExhaustedQuota: true,
      });
      return;
    }

    const userMessage: AgentMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: Date.now(),
    };

    const nextCount = questionsCount + 1;
    const isExhausted = nextCount >= MAX_AGENT_QUESTIONS;

    set({
      messages: [...messages, userMessage],
      activeInput: '',
      isTyping: true,
      questionsCount: nextCount,
      hasExhaustedQuota: isExhausted,
    });

    try {
      // Fetch from API or fallback locally
      let responseData;
      try {
        const res = await fetch('/api/agent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: query, questionIndex: nextCount }),
        });

        if (res.ok) {
          responseData = await res.json();
        } else {
          responseData = processAgentQuery(query, nextCount);
        }
      } catch {
        responseData = processAgentQuery(query, nextCount);
      }

      // Simulated human/AI streaming delay
      await new Promise((resolve) => setTimeout(resolve, 400));

      const agentMessage: AgentMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: responseData.answer,
        timestamp: Date.now(),
        chips: responseData.chips,
        isQuotaWarning: isExhausted || responseData.isQuotaWarning,
      };

      set((state) => ({
        messages: [...state.messages, agentMessage],
        isTyping: false,
      }));
    } catch (err) {
      console.error(err);
      const fallbackResponse = processAgentQuery(query, nextCount);
      const agentMessage: AgentMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: fallbackResponse.answer,
        timestamp: Date.now(),
        chips: fallbackResponse.chips,
        isQuotaWarning: isExhausted,
      };

      set((state) => ({
        messages: [...state.messages, agentMessage],
        isTyping: false,
      }));
    }
  },

  handleChipClick: (chip: AgentActionChip) => {
    if (chip.action === 'ask') {
      get().sendMessage(chip.payload);
    } else if (chip.action === 'link') {
      window.open(chip.payload, '_blank', 'noopener,noreferrer');
    } else if (chip.action === 'email') {
      window.location.href = chip.payload;
    } else if (chip.action === 'scroll') {
      const target = document.getElementById(chip.payload);
      if (target) {
        get().closeAgent();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  },

  resetSession: () => {
    set({
      messages: [INITIAL_GREETING],
      questionsCount: 0,
      isTyping: false,
      activeInput: '',
      hasExhaustedQuota: false,
    });
  },
}));
