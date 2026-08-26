'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { Bot, Music2, Sparkles, ExternalLink } from 'lucide-react';
import { useIsMobile } from '../hooks/use-mobile';
import ImageAnimate from './animations/image-reveal';
import { imageContainer } from './animations/variants';
import { useAgentStore } from '@/lib/store/agent-store';

interface SpotifyData {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  albumArtUrl?: string;
  songUrl?: string;
}

export default function About() {
  const isMobile = useIsMobile();
  const { openAgent } = useAgentStore();

  const { data: spotifyData } = useQuery<SpotifyData>({
    queryKey: ['spotify'],
    queryFn: async () => {
      try {
        const response = await fetch('/api/spotify', { cache: 'no-store' });
        if (!response.ok) return { isPlaying: false };
        return response.json();
      } catch {
        return { isPlaying: false };
      }
    },
    refetchInterval: 10000,
  });

  return (
    <section
      id="about"
      className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
        {/* Left Bio Details */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Identity & Philosophy</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4 sm:mb-6">
              WHO AM I?
            </h2>

            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-300 mb-4 sm:mb-5">
              I'm <span className="text-white font-semibold">Emmanuel</span>, a frontend & full-stack engineer who loves making complex digital experiences feel effortless. My work sits at the intersection of interaction, high performance, and AI systems.
            </p>

            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-400 mb-6">
              I design and build interfaces that are fast, minimal, and thoughtful — not just in how they look, but how they feel to the touch. My toolkit shifts with the project, but you'll usually find me working with <span className="text-gray-200">Next.js 15</span>, <span className="text-gray-200">React 19</span>, <span className="text-gray-200">Svelte</span>, <span className="text-gray-200">Tailwind CSS</span>, <span className="text-gray-200">TypeScript</span>, and <span className="text-gray-200">Vercel AI SDK</span>.
            </p>

            {/* Quick Ask Agent Chip */}
            <div className="mb-6">
              <button
                type="button"
                onClick={() => openAgent('Tell me more about Emmanuel and his background')}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full glass-panel border border-white/15 hover:border-white/30 text-xs font-mono text-gray-300 hover:text-white transition-all hover:bg-white/5 active:scale-95 whitespace-nowrap"
              >
                <Bot className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                <span>Ask AI Agent about me →</span>
              </button>
            </div>

            {/* Spotify Now Playing Status */}
            {spotifyData?.isPlaying ? (
              <a
                href={spotifyData.songUrl || 'https://open.spotify.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl glass-panel border border-white/10 hover:border-white/20 flex items-center gap-3 sm:gap-4 max-w-md transition-colors group cursor-pointer"
              >
                <div className="relative w-11 h-11 sm:w-12 sm:h-12 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                  {spotifyData.albumArtUrl ? (
                    <Image
                      src={spotifyData.albumArtUrl}
                      alt="Album cover"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <Music2 className="w-5 h-5 sm:w-6 sm:h-6 m-auto text-gray-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                      Listening on Spotify
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-white truncate group-hover:underline flex items-center gap-1.5">
                    <span>{spotifyData.title}</span>
                    <ExternalLink className="w-3 h-3 text-gray-400 inline" />
                  </p>
                  <p className="text-[11px] sm:text-xs text-gray-400 truncate">{spotifyData.artist}</p>
                </div>
              </a>
            ) : null}
          </motion.div>
        </div>

        {/* Right Photo Column */}
        <motion.div
          variants={imageContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="flex items-center justify-center w-full"
        >
          <div className="relative w-full max-w-md h-[340px] sm:h-[420px] md:h-[480px] rounded-2xl overflow-hidden glass-panel border border-white/10 shadow-2xl">
            <ImageAnimate imagedelay={0.3} />
            <Image
              src="/user.webp?height=600&width=500"
              alt="Emmanuel - Frontend Engineer"
              fill
              priority
              className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d10] via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 p-2.5 sm:p-3 rounded-xl bg-black/60 backdrop-blur-md border border-white/10">
              <p className="text-xs font-mono text-gray-300">Nwosu Ifeanyi Emmanuel</p>
              <p className="text-[11px] font-mono text-gray-400">Frontend & Fullstack Engineer</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
