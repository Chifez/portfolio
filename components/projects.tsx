'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Bot, ArrowUpRight, Sparkles } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { useCursorStore } from '@/lib/store/cursor-store';
import { Project } from '@/lib/types';
import { projects } from '@/lib/data';
import { cn } from '@/lib/utils';
import ProjectCursor from './project-cursor';
import { useAgentStore } from '@/lib/store/agent-store';

type ProjectRowProps = {
  project: Project;
  index: number;
  isActive: boolean;
  onToggle: (index: number) => void;
  onPreview: (image: string | null) => void;
  isMobile: boolean;
};

function ProjectRow({
  project,
  index,
  isActive,
  onToggle,
  onPreview,
  isMobile,
}: ProjectRowProps) {
  const { openAgent } = useAgentStore();
  const imageSrc = project.image ?? '/placeholder.svg';

  const handlePointerEnter = () => {
    if (isMobile) return;
    onPreview(imageSrc);
  };

  const handlePointerLeave = () => {
    if (isMobile) return;
    onPreview(null);
  };

  const handleAskAgent = (e: React.MouseEvent) => {
    e.stopPropagation();
    openAgent(`Tell me about the ${project.title} project and its technical architecture`);
  };

  return (
    <div className="w-full border-b border-white/10 transition-colors duration-300 hover:border-white/20">
      {/* Clickable Header Row Button */}
      <button
        type="button"
        className="w-full flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer py-5 sm:py-6 md:py-8 px-1 sm:px-4 focus:outline-none"
        onClick={() => onToggle(index)}
        onMouseEnter={handlePointerEnter}
        onMouseLeave={handlePointerLeave}
        onFocus={handlePointerEnter}
        onBlur={handlePointerLeave}
      >
        <div className="flex items-center gap-3 sm:gap-6 min-w-0 flex-1">
          <span className="text-xs sm:text-sm font-mono text-gray-500 flex-shrink-0">
            0{index + 1}
          </span>
          <h3
            className={cn(
              'text-xl sm:text-3xl md:text-5xl font-bold uppercase tracking-tight transition-colors duration-300 truncate',
              isActive ? 'text-white' : 'text-gray-300 hover:text-white'
            )}
          >
            {project.title}
          </h3>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
          <span className="hidden md:inline-block text-xs font-mono text-gray-500 uppercase">
            {project.technologies.slice(0, 3).join(' • ')}
          </span>
          <span className="text-base sm:text-lg font-mono text-gray-400 w-5 sm:w-6 text-center">
            {isActive ? '−' : '+'}
          </span>
        </div>
      </button>

      {/* Expanded Panel */}
      <AnimatePresence initial={false}>
        {isActive && (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="w-full overflow-hidden"
          >
            <div className="w-full pt-3 pb-6 sm:pb-8 px-1 sm:px-4 flex flex-col md:flex-row gap-6 md:gap-8 items-start border-t border-white/5">
              {/* Visual Preview Image */}
              <div className="relative w-full md:w-80 aspect-video rounded-xl overflow-hidden glass-panel border border-white/10 flex-shrink-0 bg-black/40">
                <Image
                  src={imageSrc}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Project Description & Action Buttons */}
              <div className="flex-1 w-full flex flex-col gap-4">
                <p className="text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-[11px] font-mono px-2.5 sm:px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions: Live Demo + Ask Agent */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 sm:py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-gray-200 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={handleAskAgent}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-full glass-panel border border-white/20 hover:border-white/40 text-xs font-mono text-gray-200 hover:text-white transition-all"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Ask Agent about this project</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Projects() {
  const isMobile = useIsMobile();
  const projectImage = useCursorStore((state) => state.projectImage);
  const setProjectImage = useCursorStore((state) => state.setProjectImage);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  const handlePreview = useCallback(
    (image: string | null) => {
      if (isMobile) return;
      setProjectImage(image);
    },
    [isMobile, setProjectImage]
  );

  useEffect(() => {
    if (isMobile) {
      setProjectImage(null);
    }
    return () => setProjectImage(null);
  }, [isMobile, setProjectImage]);

  return (
    <section
      id="projects"
      className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="w-full flex flex-col mb-8 sm:mb-10">
        <div className="flex items-center gap-2 text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Selected Work & Engineering Lab</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            PROJECTS ({projects.length})
          </h2>
          <p className="text-xs font-mono text-gray-400 max-w-xs">
            Interactive showcase of AI interfaces, developer tools, and fullstack platforms.
          </p>
        </div>
      </div>

      <div className="w-full border-t border-white/10">
        {projects.map((project: Project, index: number) => (
          <ProjectRow
            key={project.title}
            project={project}
            index={index}
            isActive={expandedIndex === index}
            onToggle={handleToggle}
            onPreview={handlePreview}
            isMobile={isMobile}
          />
        ))}
      </div>

      <ProjectCursor projectImage={projectImage ?? undefined} />
    </section>
  );
}
