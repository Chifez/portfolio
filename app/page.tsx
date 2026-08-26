'use client';

import Navigation from '@/components/navigation';
import Home from '@/components/home';
import About from '@/components/about';
import Projects from '@/components/projects';
import Resume from '@/components/resume';
import Contact from '@/components/contact';
import FloatingAgent from '@/components/agent/floating-agent';
import AgentToolbar from '@/components/agent/agent-toolbar';

export default function Page() {
  return (
    <main className="relative min-h-screen bg-[#0c0d10] text-gray-200 overflow-x-hidden selection:bg-cyan-500/30 selection:text-white">
      {/* Top Scroll-Spy Navigation Bar */}
      <Navigation />

      {/* Single-Page Continuous Sections (Compact, seamless vertical flow) */}
      <div className="w-full flex flex-col">
        <Home />
        <About />
        <Projects />
        <Resume />
        <Contact />
      </div>

      {/* Scroll-Triggered Floating Round Button (visible on scroll) */}
      <FloatingAgent />

      {/* Floating Agent Toolbar (Drawer/Modal) */}
      <AgentToolbar />
    </main>
  );
}
