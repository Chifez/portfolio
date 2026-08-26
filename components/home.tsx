'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronDown, MapPin, Sparkles } from 'lucide-react';
import AnimatedName from './animations/animated-name';
import HeroAgentTrigger from './agent/hero-agent-trigger';
import { getBlogUrl } from '@/lib/helpers';

const socialLinks = [
  {
    href: 'https://github.com/Chifez',
    label: 'GitHub',
  },
  {
    href: 'https://twitter.com/chifez4u',
    label: 'Twitter / X',
  },
  {
    href: 'https://linkedin.com/in/nwosuifeanyiemmanuel',
    label: 'LinkedIn',
  },
  {
    href: 'https://open.spotify.com/user/31xnn7hyyhveelllx7rhzen4dqbu',
    label: 'Spotify',
  },
  {
    href: getBlogUrl(),
    label: 'Blog',
  },
];

export default function Home() {
  const scrollToNext = () => {
    const aboutElem = document.getElementById('about');
    if (aboutElem) {
      aboutElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex flex-col justify-between pt-20 sm:pt-24 md:pt-28 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full"
    >
      {/* Top Tagline & Location */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3 text-[11px] sm:text-xs text-gray-400 font-mono text-center sm:text-left"
      >
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-gray-400" />
          <span>Lagos, Nigeria • Remote Global (UTC+1)</span>
        </div>
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-gray-400" />
          <span>Frontend & Software Engineer</span>
        </div>
      </motion.div>

      {/* Center Main Typographic Name & Agent Trigger */}
      <div className="my-auto py-6 sm:py-8 flex flex-col items-center justify-center w-full">
        <AnimatedName />

        {/* Fancy Hero Agent Trigger */}
        <HeroAgentTrigger />
      </div>

      {/* Bottom Bar: Social Links & Scroll Indicator */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-white/10">
        {/* Social & Blog Links */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6">
          {socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.label === 'Blog' ? '_self' : '_blank'}
              rel="noopener noreferrer"
              className="text-xs text-gray-400 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Scroll Down Indicator */}
        <motion.button
          type="button"
          onClick={scrollToNext}
          className="flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors group cursor-pointer"
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span>Scroll to explore</span>
          <ChevronDown className="w-3.5 h-3.5 group-hover:text-white transition-colors" />
        </motion.button>
      </div>
    </section>
  );
}
