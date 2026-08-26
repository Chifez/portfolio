import { EMMANUEL_PROFILE } from './data-source';
import { AgentActionChip, AgentMessage } from '../validations/agent';

export const MAX_AGENT_CHARACTERS = 200;
export const MAX_AGENT_QUESTIONS = 5;

export interface EngineResponse {
  answer: string;
  chips: AgentActionChip[];
  isQuotaWarning?: boolean;
}

export function processAgentQuery(query: string, currentQuestionCount: number): EngineResponse {
  const normalized = query.toLowerCase().trim();

  // If question limit is reached (5th question was already answered or asking past 5)
  if (currentQuestionCount >= MAX_AGENT_QUESTIONS) {
    return {
      answer: `You've completed the preliminary 5-question interview with Emmanuel's AI! For full hiring conversations, scheduling an interview, or project discussions, please connect with Emmanuel directly at ${EMMANUEL_PROFILE.email}.`,
      chips: [
        { label: '📧 Send Email Now', action: 'email', payload: `mailto:${EMMANUEL_PROFILE.email}?subject=Interview%20Inquiry%20for%20Emmanuel` },
        { label: '📝 Jump to Contact Form', action: 'scroll', payload: 'contact' },
        { label: '📄 View Resume', action: 'scroll', payload: 'resume' },
      ],
      isQuotaWarning: true,
    };
  }

  // 1. Hiring / Why hire / Summary
  if (
    normalized.includes('hire') ||
    normalized.includes('why') ||
    normalized.includes('strength') ||
    normalized.includes('value') ||
    normalized.includes('stand out') ||
    normalized.includes('pitch')
  ) {
    return {
      answer: `Emmanuel brings 3+ years of frontend & fullstack engineering expertise with a deep focus on AI UI, modern React/Next.js, and Svelte architectures. He has built developer CLI tools, optimized large-scale video pipelines by 30% at ClassroomIO, and boosted web app lighthouse performance by 94% at Uniflow. He operates autonomously, communicates with clarity, and delivers production-grade software fast.`,
      chips: [
        { label: '💼 ClassroomIO Experience', action: 'ask', payload: 'Tell me more about your work at ClassroomIO' },
        { label: '🛠️ Core Tech Stack', action: 'ask', payload: 'What is your core tech stack?' },
        { label: '🚀 View Projects', action: 'scroll', payload: 'projects' },
      ],
    };
  }

  // 2. ClassroomIO
  if (
    normalized.includes('classroom') ||
    normalized.includes('codacy') ||
    normalized.includes('edtech') ||
    normalized.includes('grading') ||
    normalized.includes('lms')
  ) {
    const exp = EMMANUEL_PROFILE.experiences[0];
    return {
      answer: `At ClassroomIO (a Codacy Pioneer '23 open-source LMS SaaS), Emmanuel:
• Built a developer CLI tool and npm package for instant LMS web app generator scaffolding.
• Implemented a high-performance video upload pipeline with Cloudflare and AWS S3 SDK, accelerating upload times by 30%.
• Integrated an automated AI exercise grading engine using Vercel AI SDK and OpenAI API to streamline tutor evaluations.`,
      chips: [
        { label: '🚀 Check AssignGPT Project', action: 'ask', payload: 'Tell me about AssignGPT and AI projects' },
        { label: '📄 View Resume', action: 'scroll', payload: 'resume' },
      ],
    };
  }

  // 3. Uniflow
  if (normalized.includes('uniflow') || normalized.includes('migration') || normalized.includes('performance') || normalized.includes('94%')) {
    const exp = EMMANUEL_PROFILE.experiences[1];
    return {
      answer: `At Uniflow (a decentralized asset control platform), Emmanuel spearheaded a full frontend migration from legacy React to Next.js App Router. This unlocked a 94% improvement in Lighthouse performance and SEO scores, while leveraging SSR and responsive image optimization to improve user engagement by 20%.`,
      chips: [
        { label: '💼 All Experience', action: 'scroll', payload: 'resume' },
        { label: '🛠️ Next.js & React Stack', action: 'ask', payload: 'What is your tech stack?' },
      ],
    };
  }

  // 4. Projects (AssignGPT, Mainstack, Convertly, ENSUBEB, Echo)
  if (normalized.includes('assign') || normalized.includes('quiz') || normalized.includes('genui') || normalized.includes('gpt')) {
    return {
      answer: `AssignGPT (QuizMeGPT) is an interactive AI tutor built with Next.js, Vercel AI SDK, Supabase, and Tailwind CSS. It leverages Generative UI principles to dynamically render real-time quizzes, scoring diagnostics, and hints on any topic on the fly.`,
      chips: [
        { label: '🔗 Open Live AssignGPT', action: 'link', payload: 'https://quizme-gpt.vercel.app/' },
        { label: '📊 Tell me about Mainstack', action: 'ask', payload: 'What is the Mainstack project?' },
      ],
    };
  }

  if (normalized.includes('mainstack') || normalized.includes('ledger') || normalized.includes('wallet')) {
    return {
      answer: `The Mainstack project is an enterprise-grade financial ledger and wallet management interface. It features complex multi-state transaction filtering, analytical charts, zero layout shift rendering, and full unit test coverage using Vitest and Zustand state management.`,
      chips: [
        { label: '🔗 Open Mainstack Demo', action: 'link', payload: 'https://mainstack-assement.vercel.app/' },
        { label: '🛠️ What tools were used?', action: 'ask', payload: 'What is your tech stack?' },
      ],
    };
  }

  if (normalized.includes('convert') || normalized.includes('audio') || normalized.includes('speech') || normalized.includes('voice')) {
    return {
      answer: `Convertly is an AI-powered speech-to-text converter built with Next.js, Express, Node.js, and MongoDB. It allows users to transcribe audio in real-time, edit text inline, and export results into formatted visual image cards or documents.`,
      chips: [
        { label: '🔗 Try Convertly', action: 'link', payload: 'https://stt-app-roan.vercel.app/' },
        { label: '🚀 Explore All Projects', action: 'scroll', payload: 'projects' },
      ],
    };
  }

  if (normalized.includes('ensubeb') || normalized.includes('government') || normalized.includes('sanity') || normalized.includes('django')) {
    return {
      answer: `ENSUBEB is the official education management portal for Enugu State's primary education board. Built with Next.js, TypeScript, Sanity CMS, and Django, it provides accessible public communication channels and easy headless content editing for government administrators.`,
      chips: [
        { label: '🔗 Visit ENSUBEB Portal', action: 'link', payload: 'https://frontend-et2i.onrender.com/' },
        { label: '🚀 Explore All Projects', action: 'scroll', payload: 'projects' },
      ],
    };
  }

  if (normalized.includes('project') || normalized.includes('work') || normalized.includes('portfolio') || normalized.includes('built')) {
    return {
      answer: `Emmanuel has engineered several prominent projects across AI, Web Apps, and Dev Tools:
1. AssignGPT / QuizMeGPT — Generative UI AI quiz engine (Vercel AI SDK, Next.js).
2. Mainstack Ledger — Financial dashboard & wallet system (Zustand, Vitest, Next.js).
3. Convertly — Speech-to-text transcription & export platform (Node.js, Express, MongoDB).
4. ENSUBEB — Government education administrative CMS portal (Sanity, Django).
5. Echo — Minimalist developer blogging platform in Svelte.`,
      chips: [
        { label: '🚀 Scroll to Projects Lab', action: 'scroll', payload: 'projects' },
        { label: '🤖 Ask about AssignGPT', action: 'ask', payload: 'Tell me about AssignGPT' },
        { label: '📊 Ask about Mainstack', action: 'ask', payload: 'What is the Mainstack project?' },
      ],
    };
  }

  // 5. Blog & Writing
  if (
    normalized.includes('blog') ||
    normalized.includes('article') ||
    normalized.includes('write') ||
    normalized.includes('writing') ||
    normalized.includes('post')
  ) {
    return {
      answer: `Emmanuel writes about frontend architecture, accessibility, React performance, and modern web development:
• "The Future of Web Development" (WebAssembly, Edge Computing & AI)
• "Designing for Accessibility" (Inclusive UI & WCAG)
• "Optimizing React Performance" (Virtualization, memoization & re-renders)
• "My Journey as a Frontend Developer"

You can read all his articles directly on his blog at blog.emcodes.xyz!`,
      chips: [
        { label: '📖 Open Emmanuel\'s Blog', action: 'link', payload: 'https://blog.emcodes.xyz' },
        { label: '🚀 Explore Projects', action: 'scroll', payload: 'projects' },
        { label: '📄 View Resume', action: 'scroll', payload: 'resume' },
      ],
    };
  }

  // 6. Tech Stack & Skills
  if (
    normalized.includes('tech') ||
    normalized.includes('stack') ||
    normalized.includes('skill') ||
    normalized.includes('react') ||
    normalized.includes('next') ||
    normalized.includes('typescript') ||
    normalized.includes('svelte') ||
    normalized.includes('tailwind')
  ) {
    return {
      answer: `Emmanuel's core technical toolkit includes:
• Languages: TypeScript, JavaScript (ES6+), SQL, HTML5/CSS3.
• Frontend: React 19, Next.js 15 (App Router), Svelte & SvelteKit, Tailwind CSS, Framer Motion, Zustand, Redux Toolkit.
• Backend & Cloud: Node.js, Express, PostgreSQL, MongoDB, Supabase, Cloudflare Workers/R2, AWS S3.
• AI & Tooling: Vercel AI SDK, OpenAI API, Vitest, Jest, Docker, Git.`,
      chips: [
        { label: '💼 ClassroomIO Tech Stack', action: 'ask', payload: 'What did you use at ClassroomIO?' },
        { label: '📄 View Full Resume', action: 'scroll', payload: 'resume' },
      ],
    };
  }

  // 7. Availability, Location, Remote, Relocation, Timezone
  if (
    normalized.includes('available') ||
    normalized.includes('availability') ||
    normalized.includes('remote') ||
    normalized.includes('location') ||
    normalized.includes('timezone') ||
    normalized.includes('relocat') ||
    normalized.includes('full-time') ||
    normalized.includes('contract')
  ) {
    return {
      answer: `Emmanuel is actively available for Full-Time, Contract, or High-Impact Engineering roles.
• Location: Lagos, Nigeria (UTC+1).
• Work Mode: 100% Remote-ready (seamless overlap with US East Coast, UK, and European teams) and open to global relocation opportunities.`,
      chips: [
        { label: '✉️ Email Emmanuel', action: 'email', payload: `mailto:${EMMANUEL_PROFILE.email}` },
        { label: '📝 Submit Contact Note', action: 'scroll', payload: 'contact' },
      ],
    };
  }

  // 8. Contact / Email / LinkedIn / Socials
  if (
    normalized.includes('contact') ||
    normalized.includes('email') ||
    normalized.includes('linkedin') ||
    normalized.includes('reach') ||
    normalized.includes('call') ||
    normalized.includes('touch') ||
    normalized.includes('phone')
  ) {
    return {
      answer: `You can reach Emmanuel through:
• Email: ${EMMANUEL_PROFILE.email}
• LinkedIn: linkedin.com/in/nwosuifeanyiemmanuel
• GitHub: github.com/Chifez
• Twitter/X: @chifez4u
• Contact: ${EMMANUEL_PROFILE.contactNumber}`,
      chips: [
        { label: '📧 Direct Email', action: 'email', payload: `mailto:${EMMANUEL_PROFILE.email}` },
        { label: '🔗 Open LinkedIn', action: 'link', payload: EMMANUEL_PROFILE.socials.linkedin },
        { label: '📝 Contact Section', action: 'scroll', payload: 'contact' },
      ],
    };
  }

  // 9. Education / Background
  if (normalized.includes('education') || normalized.includes('degree') || normalized.includes('university') || normalized.includes('college') || normalized.includes('school')) {
    return {
      answer: `Emmanuel holds a Bachelor of Engineering (B.Eng) in Electronic and Computer Engineering from the University of Nigeria, Nsukka. His academic foundation gives him deep intuition for computer architecture, networks, data structures, and algorithms.`,
      chips: [
        { label: '📄 View Education in Resume', action: 'scroll', payload: 'resume' },
        { label: '🛠️ View Skills Matrix', action: 'ask', payload: 'What is your core tech stack?' },
      ],
    };
  }

  // 10. Default / Smart Fallback
  return {
    answer: `I am Emmanuel's AI twin. I can tell you about his 3+ years in frontend & fullstack engineering, his work at ClassroomIO & Uniflow, his AI projects (AssignGPT, Convertly), his tech stack (React, Next.js, Svelte, TypeScript), or how to get in touch! What would you like to know?`,
    chips: [
      { label: '⚡ Why hire Emmanuel?', action: 'ask', payload: 'Why should we hire Emmanuel?' },
      { label: '💼 ClassroomIO Work', action: 'ask', payload: 'Tell me about ClassroomIO' },
      { label: '🛠️ Core Tech Stack', action: 'ask', payload: 'What is your tech stack?' },
      { label: '📖 Read Blog Posts', action: 'ask', payload: 'Tell me about your blog posts' },
      { label: '🚀 Featured Projects', action: 'scroll', payload: 'projects' },
    ],
  };
}
