import type React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';
import { getSiteUrl } from '@/lib/helpers';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Nwosu Emmanuel | Frontend Engineer & AI Interfaces',
    template: '%s | Nwosu Emmanuel',
  },
  description:
    'Frontend & Full Stack Engineer specializing in React, Next.js, Svelte, AI Interfaces, and modern web architectures. Building beautiful, performant, and user-friendly web experiences.',
  keywords: [
    'Frontend Engineer',
    'AI Engineer',
    'React Developer',
    'Next.js Developer',
    'Svelte Developer',
    'Web Developer',
    'TypeScript Developer',
    'Portfolio',
    'Web Development',
  ],
  authors: [{ name: 'Nwosu Emmanuel' }],
  creator: 'Nwosu Emmanuel',
  publisher: 'Nwosu Emmanuel',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: getSiteUrl(),
    title: 'Nwosu Emmanuel | Frontend Engineer & AI Interfaces',
    description:
      'Frontend & Full Stack Engineer specializing in React, Next.js, Svelte, AI Interfaces, and modern web architectures.',
    siteName: 'Nwosu Emmanuel Portfolio',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Nwosu Emmanuel - Frontend Engineer & AI Interfaces',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nwosu Emmanuel | Frontend Engineer & AI Interfaces',
    description:
      'Frontend & Full Stack Engineer specializing in React, Next.js, Svelte, AI Interfaces, and modern web architectures.',
    images: ['/twitter-image.png'],
    site: '@chifez4u',
    siteId: '@chifez4u',
    creator: '@chifez4u',
    creatorId: '@chifez4u',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className="bg-[#0c0d10] text-gray-200 antialiased selection:bg-cyan-500/30 selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
