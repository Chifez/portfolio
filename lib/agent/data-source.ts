export interface ProjectDetail {
  id: string;
  title: string;
  category: 'AI & GenUI' | 'Web Apps' | 'Dev Tools' | 'Full-Stack';
  description: string;
  longDescription: string;
  role: string;
  technologies: string[];
  link?: string;
  github?: string;
  highlights: string[];
}

export interface ExperienceDetail {
  company: string;
  location: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
  achievements: string[];
}

export interface DeveloperProfile {
  name: string;
  fullName: string;
  title: string;
  tagline: string;
  yearsOfExperience: string;
  location: string;
  timezone: string;
  email: string;
  contactNumber: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    spotify: string;
  };
  education: {
    degree: string;
    institution: string;
    field: string;
  };
  bio: string;
  philosophy: string;
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    aiAndTools: string[];
    softSkills: string[];
  };
  experiences: ExperienceDetail[];
  projects: ProjectDetail[];
  recruiterFaqs: {
    question: string;
    answer: string;
    category: 'hiring' | 'skills' | 'experience' | 'projects' | 'general';
  }[];
}

export const EMMANUEL_PROFILE: DeveloperProfile = {
  name: 'Emmanuel',
  fullName: 'Nwosu Ifeanyi Emmanuel',
  title: 'Frontend & Full-Stack Engineer | AI Interface Specialist',
  tagline: 'Crafting high-performance UIs, Generative AI interfaces, and scalable web experiences.',
  yearsOfExperience: '3+ years',
  location: 'Lagos, Nigeria (Available for Global Remote & Relocation)',
  timezone: 'UTC+1 (Flexible overlap with US East, UK, and European timezones)',
  email: 'nwosuifeanyiemmanuel01@gmail.com',
  contactNumber: '+2349070712068',
  socials: {
    github: 'https://github.com/Chifez',
    linkedin: 'https://linkedin.com/in/nwosuifeanyiemmanuel',
    twitter: 'https://twitter.com/chifez4u',
    spotify: 'https://open.spotify.com/user/31xnn7hyyhveelllx7rhzen4dqbu',
  },
  education: {
    degree: 'Bachelor of Engineering (B.Eng)',
    institution: 'University of Nigeria, Nsukka',
    field: 'Electronic and Computer Engineering',
  },
  bio: "I'm Emmanuel, a frontend engineer who loves making things feel effortless — even when they're not. My work sits at the intersection of interaction, intention, and AI. I build interfaces that are lightning-fast, minimal, and thoughtful — focusing on both aesthetic fidelity and structural engineering excellence.",
  philosophy: "Good design is invisible; great engineering makes the complex feel seamless. If it moves with purpose and looks like it belongs, I probably had something to do with it.",
  skills: {
    languages: ['TypeScript', 'JavaScript (ES6+)', 'SQL (PostgreSQL)', 'HTML5/Semantic Markup', 'CSS3/PostCSS', 'YAML'],
    frontend: ['React 19', 'Next.js 15 (App Router)', 'Svelte & SvelteKit', 'Tailwind CSS', 'Framer Motion', 'Zustand', 'Redux Toolkit', 'Radix UI', 'Shadcn UI'],
    backend: ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Supabase', 'RESTful APIs', 'GraphQL', 'Sanity CMS'],
    aiAndTools: ['Vercel AI SDK', 'OpenAI API', 'Cloudflare Workers & R2', 'AWS S3 SDK', 'Docker', 'Git / GitHub', 'Jest', 'Vitest', 'Postman'],
    softSkills: ['Autonomous Problem Solving', 'High-bandwidth Communication', 'Distributed Team Collaboration', 'Agile / Scrum Execution', 'Design Systems Thinking'],
  },
  experiences: [
    {
      company: 'ClassroomIO (Codacy Pioneer \'23)',
      location: 'London, UK (Remote)',
      role: 'Frontend Engineer (Svelte, Next.js, AI SDK)',
      period: 'July 2023 - Present',
      description: 'Open-source AI-driven Edtech SaaS to streamline education across Africa and globally.',
      technologies: ['Next.js', 'SvelteKit', 'TypeScript', 'Vercel AI SDK', 'OpenAI API', 'Cloudflare', 'AWS S3', 'Tailwind CSS'],
      achievements: [
        'Engineered a robust developer CLI tool and npm package for scaffolding and managing free, self-hostable LMS web app templates.',
        'Architected a high-performance video upload and processing system utilizing Cloudflare and AWS S3 multipart upload SDK, reducing video upload latency by 30%.',
        'Built an AI-driven automated grading system using Vercel AI SDK and OpenAI API, allowing tutors to evaluate exercise submissions accurately and with 50% faster turnaround.',
      ],
    },
    {
      company: 'Uniflow',
      location: 'London, UK (Remote)',
      role: 'Frontend Developer (React & Next.js)',
      period: 'April 2023 - May 2023',
      description: 'A decentralized platform for controlling and visualizing financial assets and cryptographic data.',
      technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Web3 / DeFi APIs'],
      achievements: [
        'Led end-to-end frontend migration from React SPA to Next.js App Router, unlocking a 94% boost in lighthouse performance metrics and SEO rankings.',
        'Implemented advanced Next.js caching, image optimization, and bundle splitting, elevating cross-browser compatibility and user satisfaction by 20%.',
      ],
    },
    {
      company: 'Schulltech',
      location: 'Lagos, Nigeria',
      role: 'Frontend Developer (React)',
      period: 'August 2022 - December 2022',
      description: 'IT consulting and educational technology software consultancy.',
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'REST APIs', 'Figma'],
      achievements: [
        'Partnered with UX/UI designers to transform Figma wireframes into pixel-perfect, reusable React design systems, reducing subsequent feature development cycle times by 40%.',
        'Engineered the production MVP for an academic library portal used by 2,000+ scholars with rock-solid REST API integrations.',
      ],
    },
  ],
  projects: [
    {
      id: 'assign-gpt',
      title: 'AssignGPT / QuizMeGPT',
      category: 'AI & GenUI',
      description: 'GPT-4 powered interactive AI tutor and generative quiz creation engine.',
      longDescription: 'Leverages Generative UI paradigms and Vercel AI SDK to dynamically construct contextual quizzes, hints, and feedback on any academic or technical topic in real time.',
      role: 'Lead Full-Stack Developer',
      technologies: ['Next.js', 'TypeScript', 'Vercel AI SDK', 'OpenAI API', 'Supabase', 'Tailwind CSS'],
      link: 'https://quizme-gpt.vercel.app/',
      highlights: [
        'Real-time streaming Generative UI components',
        'Dynamic scoring engine and instant AI feedback loops',
        'Supabase session persistence and history tracking',
      ],
    },
    {
      id: 'mainstack',
      title: 'Mainstack Dashboard & Wallet Flow',
      category: 'Web Apps',
      description: 'Enterprise-grade financial ledger, wallet management system, and analytics dashboard.',
      longDescription: 'A high-fidelity financial dashboard and wallet management flow modeled after Mainstack, providing deep analytics, transaction filtering, and wallet operations.',
      role: 'Frontend Engineer',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zustand', 'PostgreSQL', 'Vitest'],
      link: 'https://mainstack-assement.vercel.app/',
      highlights: [
        'Pixel-perfect enterprise UI with zero layout shifts',
        'Zustand state management for complex wallet state & multi-filter queries',
        'Comprehensive unit testing suite written in Vitest',
      ],
    },
    {
      id: 'convertly',
      title: 'Convertly',
      category: 'Full-Stack',
      description: 'AI-powered speech-to-text converter with multi-format export and formatting tools.',
      longDescription: 'Speech recognition and audio transcription suite that allows users to record, live-edit, and export audio transcriptions as styled image cards, PDFs, or markdown files.',
      role: 'Full-Stack Creator',
      technologies: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      link: 'https://stt-app-roan.vercel.app/',
      highlights: [
        'High-accuracy audio stream transcription processing',
        'Client-side canvas card export for instant social sharing',
        'Full REST backend with user document management',
      ],
    },
    {
      id: 'ensubeb',
      title: 'ENSUBEB Portal & CMS',
      category: 'Web Apps',
      description: 'Government agency educational administration portal and content platform.',
      longDescription: 'Official public portal and admin infrastructure for the Enugu State Universal Basic Education Board, managing primary school administrative announcements and records.',
      role: 'Frontend Engineer',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Sanity CMS', 'Django'],
      link: 'https://frontend-et2i.onrender.com/',
      highlights: [
        'Sanity CMS headless integration for non-technical government staff',
        'High-accessibility compliance for public civic infrastructure',
        'Lightning-fast page load times with ISR and CDN caching',
      ],
    },
    {
      id: 'echo',
      title: 'Echo',
      category: 'Web Apps',
      description: 'Minimalist developer blogging platform with markdown parsing and dark mode.',
      longDescription: 'A fast, lightweight personal blogging engine created in Svelte to explore compiler-driven reactivity and minimalist typography.',
      role: 'Creator & Developer',
      technologies: ['Svelte', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'Node.js'],
      link: 'https://echo-chifez.netlify.app/',
      highlights: [
        'Zero runtime overhead with Svelte compiling',
        'Custom markdown syntax highlighting and reading time estimators',
      ],
    },
  ],
  recruiterFaqs: [
    {
      question: 'Why should we hire Emmanuel?',
      answer: 'Emmanuel combines strong product intuition with deep engineering rigor. With 3+ years of experience across high-growth startups and open-source platforms (ClassroomIO, Uniflow), he excels at building fast, accessible interfaces, integrating modern AI/LLM workflows (Generative UI, Vercel AI SDK), and delivering clean, maintainable codebases.',
      category: 'hiring',
    },
    {
      question: 'What is Emmanuel\'s current availability and working preference?',
      answer: 'Emmanuel is actively available for Full-Time, Contract, or Senior Frontend / Full-Stack opportunities. He is based in Lagos (UTC+1) and works seamlessly with teams across North America, Europe, and globally.',
      category: 'hiring',
    },
    {
      question: 'What is Emmanuel\'s primary technical stack?',
      answer: 'Emmanuel\'s core stack centers on TypeScript, React 19, Next.js 15, Svelte/SvelteKit, Tailwind CSS, Zustand, Node.js, PostgreSQL/MongoDB, and AI tooling (Vercel AI SDK, OpenAI API, Cloudflare Workers).',
      category: 'skills',
    },
    {
      question: 'Can you tell me about his work at ClassroomIO?',
      answer: 'At ClassroomIO (a Codacy Pioneer \'23 open-source edtech platform), Emmanuel developed a developer CLI scaffolding tool, reduced video upload latency by 30% via Cloudflare and AWS S3 multipart streaming, and built an automated AI grading pipeline using OpenAI & Vercel AI SDK.',
      category: 'experience',
    },
    {
      question: 'How can I schedule an interview or get in touch with Emmanuel?',
      answer: 'You can email Emmanuel directly at nwosuifeanyiemmanuel01@gmail.com, reach him on LinkedIn (linkedin.com/in/nwosuifeanyiemmanuel), or submit the contact form below. He typically replies within 12-24 hours.',
      category: 'general',
    },
  ],
};
