'use client';

import { motion } from 'framer-motion';
import { Bot, Download, Sparkles, Briefcase, GraduationCap, Code2 } from 'lucide-react';
import { EMMANUEL_PROFILE } from '@/lib/agent/data-source';
import { useAgentStore } from '@/lib/store/agent-store';

export default function Resume() {
  const { openAgent } = useAgentStore();

  const handleResumeDownload = () => {
    window.open('/resume.pdf', '_blank');
  };

  return (
    <section
      id="resume"
      className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Track Record & Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white">
            RÉSUMÉ
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={handleResumeDownload}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-gray-200 transition-colors"
          >
            <span>Download PDF</span>
            <Download className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => openAgent('What are the key achievements in Emmanuel’s resume?')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full glass-panel border border-white/20 hover:border-white/40 text-xs font-mono text-gray-200 hover:text-white transition-colors"
          >
            <Bot className="w-3.5 h-3.5 text-gray-400" />
            <span>Interview Agent</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 lg:gap-16">
        {/* Left Column: Profile Summary & Skills */}
        <div className="lg:col-span-1 space-y-6 sm:space-y-10">
          {/* Identity & Bio */}
          <div className="p-4 sm:p-6 rounded-2xl glass-panel border border-white/10 space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wide">
              {EMMANUEL_PROFILE.fullName}
            </h3>
            <p className="text-xs font-mono text-gray-400">
              {EMMANUEL_PROFILE.title}
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              Result-driven engineer with 3+ years of experience crafting visually stunning, accessible, and high-performance software. Focused on React, Next.js, Svelte, and modern web architectures.
            </p>

            <div className="pt-3 border-t border-white/10 text-xs font-mono text-gray-400 space-y-2">
              <p className="truncate">Email: <a href={`mailto:${EMMANUEL_PROFILE.email}`} className="text-gray-300 hover:text-white underline">{EMMANUEL_PROFILE.email}</a></p>
              <p>Location: {EMMANUEL_PROFILE.location}</p>
              <p>Timezone: {EMMANUEL_PROFILE.timezone}</p>
            </div>
          </div>

          {/* Technical Skills Radar */}
          <div className="p-4 sm:p-6 rounded-2xl glass-panel border border-white/10 space-y-6">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white uppercase tracking-wider">
              <Code2 className="w-4 h-4 text-gray-300" />
              <span>Skills Matrix</span>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <p className="font-mono text-gray-400 mb-1.5 uppercase text-[10px]">Languages</p>
                <div className="flex flex-wrap gap-1.5">
                  {EMMANUEL_PROFILE.skills.languages.map((skill) => (
                    <span key={skill} className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-gray-400 mb-1.5 uppercase text-[10px]">Frontend & AI UI</p>
                <div className="flex flex-wrap gap-1.5">
                  {EMMANUEL_PROFILE.skills.frontend.map((skill) => (
                    <span key={skill} className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-gray-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-gray-400 mb-1.5 uppercase text-[10px]">Backend & Cloud</p>
                <div className="flex flex-wrap gap-1.5">
                  {EMMANUEL_PROFILE.skills.backend.map((skill) => (
                    <span key={skill} className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-gray-400 mb-1.5 uppercase text-[10px]">AI Tools & DevOps</p>
                <div className="flex flex-wrap gap-1.5">
                  {EMMANUEL_PROFILE.skills.aiAndTools.map((skill) => (
                    <span key={skill} className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="p-4 sm:p-6 rounded-2xl glass-panel border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white uppercase tracking-wider">
              <GraduationCap className="w-4 h-4 text-gray-300" />
              <span>Education</span>
            </div>
            <p className="text-sm font-medium text-white">{EMMANUEL_PROFILE.education.degree}</p>
            <p className="text-xs text-gray-300">{EMMANUEL_PROFILE.education.field}</p>
            <p className="text-xs font-mono text-gray-400">{EMMANUEL_PROFILE.education.institution}</p>
          </div>
        </div>

        {/* Right Column: Work Experience Timeline */}
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white uppercase tracking-wider mb-4 sm:mb-6">
            <Briefcase className="w-4 h-4 text-gray-300" />
            <span>Work Experience</span>
          </div>

          <div className="space-y-6 sm:space-y-8 relative pl-4 sm:pl-6 border-l border-white/10">
            {EMMANUEL_PROFILE.experiences.map((exp, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline node */}
                <div className="absolute -left-[23px] sm:-left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0c0d10] border-2 border-white/40 group-hover:border-white transition-colors" />

                <div className="p-4 sm:p-6 md:p-8 rounded-2xl glass-panel border border-white/10 group-hover:border-white/25 transition-all duration-300 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <h4 className="text-base sm:text-lg md:text-xl font-bold text-white">
                      {exp.company}
                    </h4>
                    <span className="text-[11px] sm:text-xs font-mono text-gray-400 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 w-fit">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-gray-300">
                    {exp.role} • <span className="text-gray-400">{exp.location}</span>
                  </p>

                  <p className="text-xs text-gray-400 italic">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 pt-2 text-xs sm:text-sm text-gray-300">
                    {exp.achievements.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2 sm:gap-2.5">
                        <span className="text-gray-400 mt-0.5">▹</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                    {exp.technologies.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-400">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
