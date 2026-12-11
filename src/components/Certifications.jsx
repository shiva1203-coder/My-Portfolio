import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  Eye,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/resumeData';
import { SectionHeader } from './SectionHeader';

function CertificateArtwork({ title, issuer, accent, hasFile }) {
  return (
    <div className="relative h-36 overflow-hidden rounded-t-3xl bg-slate-900 dark:bg-[#0B1120] border-b border-slate-200/70 dark:border-slate-800 flex items-center justify-center p-5">
      <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-15`} aria-hidden="true" />
      <svg
        viewBox="0 0 320 120"
        className="w-full h-full relative"
        role="img"
        aria-label={`${title} credential badge by ${issuer}`}
      >
        <rect
          x="6"
          y="6"
          width="308"
          height="108"
          rx="12"
          fill="none"
          stroke="rgba(148, 163, 184, 0.25)"
          strokeDasharray="5 4"
        />
        <circle
          cx="52"
          cy="60"
          r="26"
          fill={hasFile ? 'rgba(16, 185, 129, 0.16)' : 'rgba(59, 130, 246, 0.16)'}
          stroke={hasFile ? 'rgba(52, 211, 153, 0.7)' : 'rgba(96, 165, 250, 0.65)'}
          strokeWidth="1.5"
        />
        <path
          d="M42 60 L49 67 L63 53"
          fill="none"
          stroke={hasFile ? '#34D399' : '#60A5FA'}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="94"
          y="52"
          fill={hasFile ? '#6EE7B7' : '#94A3B8'}
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1"
        >
          {hasFile ? 'CERTIFICATE AVAILABLE' : 'CREDENTIAL RECORD'}
        </text>
        <text
          x="94"
          y="74"
          fill="#F8FAFC"
          fontSize="14"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          {issuer}
        </text>
      </svg>
    </div>
  );
}

function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[85] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl bg-white dark:bg-[#0C1120] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
        >
          {/* Modal Header */}
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  {certificate.issuer}
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {certificate.issuedDate || certificate.date}
                </span>
                {certificate.duration && (
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/20">
                    {certificate.duration}
                  </span>
                )}
              </div>
              <h3
                id="certificate-modal-title"
                className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white"
              >
                {certificate.credentialTitle || certificate.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="flex-1 bg-slate-100 dark:bg-[#070A12] min-h-[380px] sm:min-h-[500px]">
            <iframe
              src={`${certificate.certificateUrl}#view=FitH`}
              title={`${certificate.title} certificate document`}
              className="w-full h-[55vh] sm:h-[62vh] border-0"
            />
          </div>

          {/* Modal Footer Actions */}
          <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#0C1120]">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={certificate.certificateUrl}
                download={certificate.certificateFileName || undefined}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>

              <a
                href={certificate.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold glass-card text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open in New Tab</span>
              </a>
            </div>

            {certificate.verifyUrl && (
              <a
                href={certificate.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Verify Official Credential</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Certifications"
          title="Credentials & Continuous Learning"
          subtitle="Verified programs and workshops across AI, cloud architecture, Python, React JS, and entrepreneurship."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS_DATA.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="group glass-card rounded-3xl overflow-hidden flex flex-col justify-between hover:border-blue-500/45 hover:-translate-y-1 transition-all"
            >
              <div>
                <CertificateArtwork
                  title={cert.title}
                  issuer={cert.issuer}
                  accent={cert.accent}
                  hasFile={Boolean(cert.certificateUrl)}
                />

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {cert.category}
                    </span>

                    {cert.duration && (
                      <span className="inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/25">
                        <Clock className="w-3 h-3" />
                        {cert.duration}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {cert.title}
                    </h3>
                    {cert.credentialTitle && cert.credentialTitle !== cert.title && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {cert.credentialTitle}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Award className="w-4 h-4 text-violet-500" />
                      {cert.issuer}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {cert.date}
                    </span>
                  </div>
                </div>
              </div>

              {cert.certificateUrl && (
                <div className="px-6 pb-6 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-md shadow-blue-600/20 transition-all"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Certificate</span>
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${cert.title} credential`}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold glass-card text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Verify</span>
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      {selectedCert && (
        <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
      )}
    </section>
  );
}
