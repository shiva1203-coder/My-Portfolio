import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';
import { SectionHeader } from './SectionHeader';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullName = formData.fullName.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!fullName || !email || !subject || !message) {
      setStatus({ type: 'error', message: 'Please fill in all required fields before sending.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus({ type: 'error', message: 'Please provide a valid email address.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        const result = await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: fullName,
            from_email: email,
            subject,
            message,
            to_email: PERSONAL_INFO.email,
          },
          { publicKey }
        );

        if (result.status !== 200) {
          throw new Error('Failed to deliver message via EmailJS.');
        }

        setStatus({
          type: 'success',
          message: 'Your message has been delivered successfully! Thank you for reaching out.',
        });
        setFormData(INITIAL_FORM);
        return;
      }

      // Fallback to /api/contact backend (Vercel serverless or local dev middleware)
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fullName,
          email,
          subject,
          message,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.ok) {
        throw new Error(
          payload.error ||
            'Unable to send message automatically right now. Please use the direct email link alongside this form.'
        );
      }

      setStatus({
        type: 'success',
        message: 'Your message has been delivered successfully! Thank you for reaching out.',
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err?.message ||
          'Message delivery failed. Please contact directly via email or phone.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallbackHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect and Build Something Great!"
          subtitle="Available for software developer roles, internships, and collaborative AI or web projects."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Direct Contact Information</h3>

              <div className="space-y-4">
                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="flex items-start gap-4 p-3.5 rounded-2xl hover:bg-slate-100/80 dark:hover:bg-slate-800/50 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider font-medium text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors font-mono">
                      {PERSONAL_INFO.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.emailHref}
                  className="flex items-start gap-4 p-3.5 rounded-2xl hover:bg-slate-100/80 dark:hover:bg-slate-800/50 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-violet-500 transition-colors break-all">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-3.5 rounded-2xl">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider font-medium text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>

                <a
                  href={PERSONAL_INFO.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-3.5 rounded-2xl hover:bg-slate-100/80 dark:hover:bg-slate-800/50 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                    <ExternalLink className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider font-medium text-slate-500 dark:text-slate-400">
                      Portfolio URL
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-indigo-500 transition-colors font-mono">
                      {PERSONAL_INFO.portfolioDisplay}
                    </p>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800">
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400 mb-3">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={PERSONAL_INFO.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 hover:border-blue-500/50 border border-slate-200 dark:border-slate-700 transition-all"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 hover:border-blue-500/50 border border-slate-200 dark:border-slate-700 transition-all"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 hover:border-amber-500/50 border border-slate-200 dark:border-slate-700 transition-all"
                  >
                    <LeetCodeIcon className="w-4 h-4" />
                    <span>LeetCode</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-9 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-[#080B14]/80 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-[#080B14]/80 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Role opportunity, project collaboration, or inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-[#080B14]/80 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-white/90 dark:bg-[#080B14]/80 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/60 focus:border-blue-500 transition-all resize-y"
                />
              </div>

              {status.type === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="flex flex-col gap-2 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={mailtoFallbackHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold underline hover:text-rose-500 self-start ml-7"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send via your email client instead</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 disabled:opacity-60 disabled:cursor-not-allowed shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
