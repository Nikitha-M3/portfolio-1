import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  ExternalLink,
  Copy,
  Check,
  Send,
  Award,
  MapPin,
} from 'lucide-react';
import type { Experience, Education, Certification } from '../../types';
import { useGame } from '../../hooks/useGame';

export function SectionHeader({
  eyebrow,
  title,
  description,
  accent,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  accent: string;
  action?: React.ReactNode;
}) {
  const words = title.split(' ');
  const head = words.slice(0, -1).join(' ');
  const tail = words[words.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
    >
      <div>
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] mb-4 text-zinc-600 dark:text-zinc-400">
          <span className="h-px w-10" style={{ backgroundColor: accent }} />
          {eyebrow}
        </p>
        <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-zinc-950 dark:text-zinc-50 leading-[0.95]">
          {head && <>{head} </>}
          <span className="font-serif-italic font-normal" style={{ color: accent }}>
            {tail}
          </span>
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-4 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}

export function AboutSection({
  aboutText,
  location,
  accent,
  stats,
  onEnter,
}: {
  aboutText: string;
  location?: string;
  accent: string;
  stats: { label: string; value: string }[];
  onEnter: () => void;
}) {
  return (
    <motion.section
      id="about"
      onViewportEnter={onEnter}
      viewport={{ amount: 0.25 }}
      className="py-14 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
    >
      <SectionHeader eyebrow="Profile" title="About" accent={accent} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 rounded-2xl surface-card p-6 sm:p-8">
          <p className="text-base sm:text-[17px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {aboutText}
          </p>
          {location && (
            <div className="mt-6 pt-5 border-t border-black/[0.07] dark:border-white/[0.06] flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400">
              <MapPin size={14} style={{ color: accent }} />
              <span>{location}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
          {stats.map((st) => (
            <div
              key={st.label}
              className="rounded-2xl surface-card p-5 flex flex-col justify-between"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                {st.label}
              </span>
              <span className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-2">
                {st.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export function ExperienceSection({
  experience,
  accent,
  onEnter,
}: {
  experience: Experience[];
  accent: string;
  onEnter: () => void;
}) {
  return (
    <motion.section
      id="experience"
      onViewportEnter={onEnter}
      viewport={{ amount: 0.2 }}
      className="py-14 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
    >
      <SectionHeader eyebrow="Career" title="Experience" accent={accent} />

      <div className="relative pl-8 sm:pl-12">
        {/* Timeline rail */}
        <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
        <div className="space-y-6">
        {experience.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl surface-card surface-card-hover p-6 sm:p-8"
            style={{ ['--spot-color' as string]: accent }}
          >
            <span
              className="absolute -left-8 sm:-left-12 top-8 w-[15px] h-[15px] sm:w-[23px] sm:h-[23px] rounded-full border-4 border-[var(--bg-page)]"
              style={{ backgroundColor: accent, boxShadow: `0 0 0 1px ${accent}55, 0 0 24px ${accent}` }}
            />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  {exp.company}
                </p>
              </div>
              <span className="self-start sm:self-auto font-mono text-xs px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.07] text-zinc-700 dark:text-zinc-300">
                {exp.period}
              </span>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
              {exp.description}
            </p>

            <ul className="space-y-2 pt-3 border-t border-black/[0.06] dark:border-white/[0.05]">
              {exp.achievements.map((item, i) => (
                <li
                  key={i}
                  className="text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2.5"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
        </div>
      </div>
    </motion.section>
  );
}

export function CredentialsSection({
  education,
  certifications,
  accent,
  onEnterEducation,
  onEnterCertifications,
}: {
  education: Education[];
  certifications: Certification[];
  accent: string;
  onEnterEducation: () => void;
  onEnterCertifications: () => void;
}) {
  return (
    <>
      <motion.section
        id="education"
        onViewportEnter={onEnterEducation}
        viewport={{ amount: 0.25 }}
        className="py-14 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
      >
        <SectionHeader eyebrow="Academic" title="Education" accent={accent} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {education.map((edu) => (
            <div key={edu.id} className="rounded-2xl surface-card p-6">
              <span className="font-mono text-xs text-zinc-500">
                {edu.period}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-zinc-900 dark:text-zinc-100 mt-1.5">
                {edu.degree}
              </h3>
              <p className="text-sm font-medium mt-1" style={{ color: accent }}>
                {edu.institution}
              </p>
              {edu.description && (
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
                  {edu.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="certifications"
        onViewportEnter={onEnterCertifications}
        viewport={{ amount: 0.25 }}
        className="py-14 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
      >
        <SectionHeader
          eyebrow="Verified"
          title="Certifications"
          accent={accent}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl surface-card surface-card-hover p-6 flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mb-4 border"
                  style={{
                    backgroundColor: `${accent}12`,
                    borderColor: `${accent}30`,
                    color: accent,
                  }}
                >
                  <Award size={17} />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">
                  {cert.name}
                </h3>
              </div>
              <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.05] flex items-center justify-between text-xs font-mono text-zinc-600 dark:text-zinc-400">
                <span>{cert.issuer}</span>
                <span>{cert.date}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </>
  );
}

export function ContactSection({
  contactEmail,
  contactLinks,
  accent,
  roleLabel,
  onEnter,
}: {
  contactEmail: string;
  contactLinks: { label: string; url: string; icon: string }[];
  accent: string;
  roleLabel: string;
  onEnter: () => void;
}) {
  const { playSfx, unlockAchievement } = useGame();
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    playSfx('select');
    navigator.clipboard?.writeText(contactEmail).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    playSfx('mission');
    setSentNotice(true);
    unlockAchievement('comms-active');
    setFormState({ name: '', email: '', message: '' });
    window.setTimeout(() => setSentNotice(false), 5000);
  };

  return (
    <motion.section
      id="contact"
      onViewportEnter={onEnter}
      viewport={{ amount: 0.25 }}
      className="py-14 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] mb-4 text-zinc-600 dark:text-zinc-400">
            <span className="h-px w-10" style={{ backgroundColor: accent }} />
            Contact
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.045em] text-zinc-950 dark:text-zinc-50 leading-[0.92] mb-5">
            Let&apos;s build something{' '}
            <span className="font-serif-italic font-normal" style={{ color: accent }}>
              remarkable.
            </span>
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-7">
            Interested in collaborating on {roleLabel.toLowerCase()} initiatives or full-time roles? Reach out directly via email or send a message.
          </p>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl surface-card">
              <a
                href={`mailto:${contactEmail}`}
                className="flex items-center gap-2.5 min-w-0 text-sm font-mono text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white truncate"
              >
                <Mail size={15} style={{ color: accent }} />
                <span className="truncate">{contactEmail}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.05] dark:bg-white/[0.05] hover:bg-black/[0.1] dark:hover:bg-black/[0.08] dark:bg-white/[0.1] text-zinc-700 dark:text-zinc-300 transition-colors shrink-0 cursor-pointer"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {contactLinks
                .filter((l) => l.url && l.url !== '#')
                .map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl surface-card surface-card-hover text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={12} className="text-zinc-500" />
                  </a>
                ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl surface-card p-6 sm:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.09] dark:border-white/[0.08] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-black/30 dark:focus:border-white/25 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="jane@company.com"
                  value={formState.email}
                  onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.09] dark:border-white/[0.08] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-black/30 dark:focus:border-white/25 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                Message
              </label>
              <textarea
                required
                rows={4}
                placeholder="Tell me about your project or team..."
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.09] dark:border-white/[0.08] text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-black/30 dark:focus:border-white/25 transition-colors resize-none"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-zinc-950 cursor-pointer"
                style={{ backgroundColor: accent, boxShadow: `0 14px 40px -14px ${accent}` }}
              >
                <Send size={13} />
                <span>Send Message</span>
              </button>

              {sentNotice && (
                <span className="text-xs text-emerald-400 font-medium">
                  Message received — thank you!
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
