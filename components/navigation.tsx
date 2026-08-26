'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Download, Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './logo';
import { useAgentStore } from '@/lib/store/agent-store';
import { getBlogUrl } from '@/lib/helpers';

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home');
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openAgent } = useAgentStore();

  const navItems = [
    { id: 'home', label: 'Home', isAnchor: true },
    { id: 'about', label: 'About', isAnchor: true },
    { id: 'projects', label: 'Projects', isAnchor: true },
    { id: 'blog', label: 'Blog', isAnchor: false, href: getBlogUrl() },
    { id: 'resume', label: 'Résumé', isAnchor: true },
    { id: 'contact', label: 'Contact', isAnchor: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 30);

      // Scroll Spy logic for anchor sections
      const anchorSections = navItems
        .filter((item) => item.isAnchor)
        .map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 180;

      for (let i = anchorSections.length - 1; i >= 0; i--) {
        const section = anchorSections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResumeClick = () => {
    window.open('/resume.pdf', '_blank');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          hasScrolled
            ? 'py-3 bg-[#0c0d10]/90 backdrop-blur-md shadow-md shadow-black/20'
            : 'py-4 sm:py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Logo & Availability Badge */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div
              onClick={() => scrollToSection('home')}
              className="cursor-pointer hover:opacity-80 transition-opacity"
            >
              <Logo size={36} />
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-[11px] font-mono text-gray-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for Opportunities</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 sm:gap-1.5">
            {navItems.map((item) => {
              const isActive = item.isAnchor && activeSection === item.id;

              if (!item.isAnchor && item.href) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className="relative px-3 py-1.5 rounded-full text-xs font-medium tracking-wide text-gray-400 hover:text-white transition-colors"
                  >
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}

            {/* Quick Agent Trigger in Nav */}
            <button
              type="button"
              onClick={() => openAgent()}
              className="inline-flex items-center gap-1.5 ml-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-gray-200 hover:text-white text-xs font-medium transition-all active:scale-95"
            >
              <Bot className="w-3.5 h-3.5 text-gray-300" />
              <span>AI Agent</span>
            </button>

            {/* Resume Download */}
            <button
              type="button"
              onClick={handleResumeClick}
              className="hidden lg:inline-flex items-center gap-1 ml-1 px-3 py-1.5 rounded-full text-xs text-gray-400 hover:text-white transition-colors"
            >
              <span>CV</span>
              <Download className="w-3 h-3" />
            </button>
          </nav>

          {/* Mobile Right Controls: Agent Button + Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => openAgent()}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-gray-200 text-xs font-medium"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Agent</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Animated Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-[#0c0d10]/95 backdrop-blur-xl md:hidden pt-24 px-6 flex flex-col justify-between pb-8"
          >
            <div className="flex flex-col space-y-6">
              <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500">
                Menu
              </span>

              <div className="flex flex-col space-y-4">
                {navItems.map((item, idx) => {
                  const isActive = item.isAnchor && activeSection === item.id;

                  if (!item.isAnchor && item.href) {
                    return (
                      <motion.a
                        key={item.id}
                        href={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="text-2xl font-bold text-gray-300 hover:text-white flex items-center justify-between"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-5 h-5 text-gray-500" />
                      </motion.a>
                    );
                  }

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className={`text-2xl font-bold text-left transition-colors flex items-center justify-between ${
                        isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white/10 text-white">
                          Current
                        </span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Mobile Menu Footer Actions */}
            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAgent();
                }}
                className="w-full py-3 rounded-xl bg-white text-black font-semibold text-sm flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4" />
                <span>Interview Emmanuel AI</span>
              </button>

              <button
                type="button"
                onClick={handleResumeClick}
                className="w-full py-3 rounded-xl glass-panel border border-white/15 text-gray-200 text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/5"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
