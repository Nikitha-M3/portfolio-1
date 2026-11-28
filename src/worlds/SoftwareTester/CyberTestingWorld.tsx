import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, Play, ShieldCheck, Terminal, X } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { CyberTestingScene } from './CyberTestingScene';
import { WorldHero } from '../../components/worlds/WorldHero';
import {
  SectionHeader,
  AboutSection,
  ExperienceSection,
  CredentialsSection,
  ContactSection,
} from '../../components/worlds/PortfolioShared';
import type { Project } from '../../types';

const ACCENT = '#38bdf8';
const CURRENT_YEAR = new Date().getFullYear();

const TEST_SUITES = [
  {
    id: 'functional',
    label: 'Functional E2E',
    command: 'npx playwright test specs/checkout.spec.ts',
    cases: [
      { name: 'Guest & authenticated cart state persistence', ms: '142ms' },
      { name: 'Coupon boundary & tax calculation accuracy', ms: '89ms' },
      { name: 'Payment gateway callback & order confirmation', ms: '214ms' },
    ],
  },
  {
    id: 'api',
    label: 'API Contract',
    command: 'newman run collections/orders-api.json -e prod.env',
    cases: [
      { name: 'POST /v1/orders returns 201 + valid JSON schema', ms: '48ms' },
      { name: 'Unauthorized token rejected with 401 status', ms: '29ms' },
      { name: 'Rate limiter headers enforced at threshold', ms: '64ms' },
    ],
  },
  {
    id: 'security',
    label: 'OWASP Security',
    command: 'zap-baseline.py -t https://app.target.internal',
    cases: [
      { name: 'SQLi & XSS payload sanitization across inputs', ms: '115ms' },
      { name: 'HttpOnly, Secure & SameSite cookie flags set', ms: '31ms' },
      { name: 'Session invalidation verified on role change', ms: '76ms' },
    ],
  },
] as const;

export function CyberTestingWorld() {
  const { worldData, character, setCurrentSection, playSfx } = useGame();
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSuiteId, setActiveSuiteId] = useState<string>('functional');
  const [passedCount, setPassedCount] = useState<number>(3);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;
    if (passedCount >= 3) {
      setIsRunning(false);
      return;
    }
    const timer = setTimeout(() => {
      setPassedCount((c) => c + 1);
    }, 280);
    return () => clearTimeout(timer);
  }, [isRunning, passedCount]);

  const currentSuite = TEST_SUITES.find((s) => s.id === activeSuiteId) ?? TEST_SUITES[0];

  const runSuite = (suiteId = activeSuiteId) => {
    playSfx('select');
    setActiveSuiteId(suiteId);
    setPassedCount(0);
    setIsRunning(true);
  };

  if (!worldData || !character) return null;

  const {
    skills,
    toolsOrTech,
    projects,
    experience,
    education,
    certifications,
    contactEmail,
    contactLinks,
  } = worldData;

  const categories = ['All', ...Array.from(new Set(skills.map((s) => s.category ?? 'Core')))];
  const filteredSkills =
    skillFilter === 'All' ? skills : skills.filter((s) => (s.category ?? 'Core') === skillFilter);

  const onEnter = (id: string) => () => setCurrentSection(id);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-zinc-900 dark:text-zinc-900 dark:text-zinc-100 transition-colors duration-300 relative overflow-x-hidden">
      {/* 1. HERO */}
      <WorldHero
        accent={ACCENT}
        eyebrow={character.worldName}
        title={character.name}
        image={character.image}
        tagline={worldData.heroTagline}
        description={worldData.heroDescription}
        scene={<CyberTestingScene />}
        primary={{ label: 'View Case Studies', target: 'projects' }}
        secondary={{ label: 'Get in Touch', target: 'contact' }}
        marqueeItems={skills.map((sk) => sk.name)}
        stats={[
          { label: 'Skills', value: `${skills.length}+ core` },
          { label: 'Projects', value: `${projects.length} shipped` },
          { label: 'Certified', value: `${certifications.length} creds` },
        ]}
        onEnter={onEnter('hero')}
      />

      {/* 2. ABOUT */}
      <AboutSection
        aboutText={worldData.aboutText}
        location={worldData.location}
        accent={ACCENT}
        stats={[
          { label: 'Focus', value: 'Manual & API QA' },
          { label: 'Case Studies', value: `${projects.length} Delivered` },
          { label: 'Certifications', value: `${certifications.length} ISTQB / API` },
        ]}
        onEnter={onEnter('about')}
      />

      {/* 3. SKILLS */}
      <motion.section
        id="skills"
        onViewportEnter={onEnter('skills')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
      >
        <SectionHeader
          eyebrow="Capabilities"
          title="Quality Assurance Skills"
          accent={ACCENT}
          action={
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => {
                const active = skillFilter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      playSfx('select');
                      setSkillFilter(cat);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-black/[0.08] text-zinc-950 dark:bg-black/[0.08] dark:bg-white/[0.1] dark:text-white border border-black/15 dark:border-white/15'
                        : 'bg-black/[0.02] dark:bg-white/[0.02] text-zinc-600 dark:text-zinc-400 border border-black/[0.07] dark:border-white/[0.06] hover:text-zinc-800 dark:text-zinc-200'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Interactive Quality Gate & Test Runner Console */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 rounded-3xl surface-card overflow-hidden border border-black/[0.08] dark:border-white/[0.08]"
          style={{ ['--spot-color' as string]: ACCENT }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-black/[0.07] dark:border-white/[0.07] bg-black/[0.025] dark:bg-white/[0.025]">
            <div className="flex flex-wrap items-center gap-2">
              <Terminal size={14} style={{ color: ACCENT }} />
              <div className="flex flex-wrap gap-1">
                {TEST_SUITES.map((suite) => {
                  const active = suite.id === currentSuite.id;
                  return (
                    <button
                      key={suite.id}
                      onClick={() => runSuite(suite.id)}
                      className={`px-3 py-1 rounded-lg font-mono text-[11px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-black/[0.08] dark:bg-white/[0.1] text-zinc-950 dark:text-white font-semibold'
                          : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                      }`}
                    >
                      {suite.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => runSuite(currentSuite.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold text-[#07070a] transition-transform active:scale-95 cursor-pointer"
              style={{ backgroundColor: ACCENT }}
            >
              <Play size={11} className={isRunning ? 'animate-pulse' : ''} />
              {isRunning ? 'Running...' : 'Run Suite'}
            </button>
          </div>

          <div className="p-5 sm:p-6 space-y-4">
            <div className="font-mono text-xs text-zinc-600 dark:text-zinc-400 flex items-center justify-between gap-2 pb-3 border-b border-black/[0.06] dark:border-white/[0.06]">
              <span className="truncate">$ {currentSuite.command}</span>
              <span className="shrink-0 text-emerald-600 dark:text-emerald-400">
                {passedCount}/{currentSuite.cases.length} passed
              </span>
            </div>

            <div className="space-y-2.5">
              {currentSuite.cases.map((tc, i) => {
                const passed = i < passedCount;
                return (
                  <motion.div
                    key={`${currentSuite.id}-${tc.name}`}
                    initial={{ opacity: 0.4, x: -6 }}
                    animate={{ opacity: passed ? 1 : 0.45, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center justify-between gap-3 rounded-xl px-4 py-3 bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.06] dark:border-white/[0.06]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] shrink-0 ${
                          passed
                            ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                            : 'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
                        }`}
                      >
                        <Check size={11} />
                      </span>
                      <span className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 truncate">
                        {tc.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 font-mono text-[10px]">
                      <span className="text-zinc-500">{tc.ms}</span>
                      <span
                        className={`px-2 py-0.5 rounded-md ${
                          passed
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : 'bg-zinc-500/10 text-zinc-500'
                        }`}
                      >
                        {passed ? 'PASS' : 'WAIT'}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl surface-card surface-card-hover p-5 flex flex-col justify-between"
              style={{ ['--spot-color' as string]: ACCENT }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400">
                    {skill.category ?? 'Core'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <Check size={10} /> Verified
                  </span>
                </div>

                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                  {skill.name}
                </h3>

                {skill.description && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {skill.description}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.05] flex items-center justify-between font-mono text-[10px] text-zinc-500">
                <span>suite://{skill.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}</span>
                <span style={{ color: ACCENT }}>SPEC {String(idx + 1).padStart(2, '0')}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 4. TOOLS */}
      <motion.section
        id="tools"
        onViewportEnter={onEnter('tools')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
      >
        <SectionHeader
          eyebrow="Toolchain"
          title="Testing Tools & Frameworks"
          description="Automation, defect orchestration, API verification, and security QA gates."
          accent={ACCENT}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {toolsOrTech.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl surface-card surface-card-hover p-5 flex flex-col justify-between"
              style={{ ['--spot-color' as string]: ACCENT }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="px-2.5 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider border"
                    style={{
                      backgroundColor: `${ACCENT}12`,
                      borderColor: `${ACCENT}30`,
                      color: ACCENT,
                    }}
                  >
                    {tool.badge ?? tool.category}
                  </span>
                  <ShieldCheck size={14} className="text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors" />
                </div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                  {tool.name}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.05] flex items-center justify-between font-mono text-[10px] text-zinc-500">
                <span>{tool.category}</span>
                <span>GATE {String(idx + 1).padStart(2, '0')}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 5. PROJECTS */}
      <motion.section
        id="projects"
        onViewportEnter={onEnter('projects')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
      >
        <SectionHeader
          eyebrow="Selected Work"
          title="QA Case Studies"
          accent={ACCENT}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => {
                playSfx('select');
                setSelectedProject(project);
              }}
              className="group rounded-2xl surface-card surface-card-hover p-6 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    REPORT // 0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 size={11} /> Passed
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-zinc-950 dark:group-hover:text-white">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {project.description}
                </p>

                {project.roleImpact && (
                  <div className="mb-4 px-3 py-2 rounded-xl bg-black/[0.025] dark:bg-white/[0.025] border border-black/[0.06] dark:border-white/[0.06] font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                    {project.roleImpact}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-black/[0.04] dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-black/[0.07] dark:border-white/[0.06]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.07] dark:border-white/[0.06] flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-zinc-950 dark:hover:text-white">
                <span>View case study</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: ACCENT }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-[80] bg-black/50 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.96, opacity: 0, y: 8 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.96, opacity: 0, y: 8 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-xl w-full rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#111114] p-6 sm:p-8 relative shadow-2xl"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-1.5 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.06] dark:bg-white/[0.06] transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>

                <p className="font-mono text-xs uppercase tracking-wider mb-1.5" style={{ color: ACCENT }}>
                  Case Study 0{selectedProject.missionLevel ?? 1}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Key Deliverables
                </h4>
                <ul className="space-y-2 mb-6">
                  {selectedProject.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                      <CheckCircle2 size={15} className="shrink-0 mt-0.5" style={{ color: ACCENT }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {selectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.09] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {selectedProject.roleImpact && (
                  <div className="p-3.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.07] text-xs font-mono text-zinc-700 dark:text-zinc-300">
                    Impact: {selectedProject.roleImpact}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* 6. EXPERIENCE */}
      <ExperienceSection
        experience={experience}
        accent={ACCENT}
        onEnter={onEnter('experience')}
      />

      {/* 7 & 8. EDUCATION & CERTIFICATIONS */}
      <CredentialsSection
        education={education}
        certifications={certifications}
        accent={ACCENT}
        onEnterEducation={onEnter('education')}
        onEnterCertifications={onEnter('certifications')}
      />

      {/* 9. CONTACT */}
      <ContactSection
        contactEmail={contactEmail}
        contactLinks={contactLinks}
        accent={ACCENT}
        roleLabel="QA Engineering"
        onEnter={onEnter('contact')}
      />

      <footer className="max-w-6xl mx-auto px-5 sm:px-8 py-8 border-t border-black/[0.07] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
        <span>{character.name} · {character.worldName}</span>
        <span className="font-mono">&copy; {CURRENT_YEAR}</span>
      </footer>
    </div>
  );
}
