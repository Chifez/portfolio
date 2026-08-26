'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Copy, Check, Send, Sparkles, ArrowUpRight } from 'lucide-react';
import { contactSchema, type ContactFormData } from '@/lib/validations/contact';
import { EMMANUEL_PROFILE } from '@/lib/agent/data-source';

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);

  const { mutate: submitForm, isPending } = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Something went wrong');
      }

      return response.json();
    },
    onSuccess: () => {
      toast.success('Message sent successfully! Emmanuel will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const validatedData = contactSchema.parse(formData);
      submitForm(validatedData);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMMANUEL_PROFILE.email);
    setCopied(true);
    toast.success('Email copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { name: 'LinkedIn', url: EMMANUEL_PROFILE.socials.linkedin },
    { name: 'GitHub', url: EMMANUEL_PROFILE.socials.github },
    { name: 'Twitter / X', url: EMMANUEL_PROFILE.socials.twitter },
    { name: 'Spotify', url: EMMANUEL_PROFILE.socials.spotify },
    { name: 'Blog', url: 'https://blog.emcodes.xyz' },
  ];

  return (
    <section
      id="contact"
      className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col justify-between"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
        {/* Left Information */}
        <div className="space-y-6 sm:space-y-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400 uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-gray-400" />
              <span>Direct Connection & Hiring</span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-3 sm:mb-4">
              LET&apos;S TALK!
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-400">
              Have an exciting role, project, or want to collaborate? Reach out directly.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm font-mono text-gray-300">
            {/* Email with copy button */}
            <div className="p-3.5 sm:p-4 rounded-xl glass-panel border border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <a
                  href={`mailto:${EMMANUEL_PROFILE.email}`}
                  className="text-gray-200 hover:text-white underline transition-colors truncate"
                >
                  {EMMANUEL_PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex-shrink-0"
                title="Copy email"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone */}
            <div className="p-3.5 sm:p-4 rounded-xl glass-panel border border-white/10 flex items-center gap-2.5 sm:gap-3">
              <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span>{EMMANUEL_PROFILE.contactNumber}</span>
            </div>

            {/* Location */}
            <div className="p-3.5 sm:p-4 rounded-xl glass-panel border border-white/10 flex items-center gap-2.5 sm:gap-3">
              <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span className="truncate">{EMMANUEL_PROFILE.location}</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="pt-2 sm:pt-4">
            <p className="text-[11px] sm:text-xs font-mono text-gray-400 uppercase mb-3">Connect on socials</p>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full glass-panel border border-white/10 text-xs font-mono text-gray-300 hover:text-white hover:border-white/30 transition-colors"
                >
                  <span>{s.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="p-4 sm:p-6 md:p-8 rounded-2xl glass-panel border border-white/10 shadow-2xl">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">Send a Direct Message</h3>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label className="block text-[11px] sm:text-xs font-mono text-gray-400 mb-1.5 sm:mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Sarah Connor"
                  required
                  className="w-full bg-[#181c28] text-white placeholder-gray-500 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 sm:py-3 border border-white/10 focus:border-white/40 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] sm:text-xs font-mono text-gray-400 mb-1.5 sm:mb-2">Your Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. sarah@company.com"
                  required
                  className="w-full bg-[#181c28] text-white placeholder-gray-500 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 sm:py-3 border border-white/10 focus:border-white/40 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-mono text-gray-400 mb-1.5 sm:mb-2">Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Hey Emmanuel, I'd love to chat about a Frontend role or project..."
                required
                rows={4}
                className="w-full bg-[#181c28] text-white placeholder-gray-500 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 sm:py-3 border border-white/10 focus:border-white/40 focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-3 sm:py-3.5 px-6 rounded-xl bg-white text-black hover:bg-gray-200 font-bold text-xs sm:text-sm tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isPending ? (
                <span>Sending message...</span>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Clean Footer */}
      <footer className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/10 flex items-center justify-center text-[11px] sm:text-xs font-mono text-gray-500 text-center">
        <p>© {new Date().getFullYear()} Nwosu Ifeanyi Emmanuel. All rights reserved.</p>
      </footer>
    </section>
  );
}
