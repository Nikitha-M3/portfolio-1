import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Code2,
  Terminal,
  Layers,
  Play,
  Globe,
  X,
} from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { CodeKingdomScene } from './CodeKingdomScene';
import { WorldHero } from '../../components/worlds/WorldHero';
import {
  SectionHeader,
  AboutSection,
  ExperienceSection,
  CredentialsSection,
  ContactSection,
} from '../../components/worlds/PortfolioShared';
import type { Project } from '../../types';

const ACCENT = '#f43f5e';
const CURRENT_YEAR = new Date().getFullYear();

const LARAVEL_TABS = [
  {
    id: 'routes',
    file: 'routes/api.php',
    endpoint: 'POST /api/v1/orders/checkout',
    code: [
      "Route::middleware(['auth:sanctum', 'throttle:api'])",
      "  ->prefix('v1')->group(function () {",
      "    Route::post('/orders/checkout', [OrderController::class, 'store']);",
      "    Route::get('/catalog/products', [CatalogController::class, 'index']);",
      '  });',
    ],
    response: [
      'HTTP/1.1 201 Created · 42ms',
      '{ "status": "dispatched", "order_ref": "ORD-9042", "queue": "emails" }',
    ],
  },
  {
    id: 'eloquent',
    file: 'app/Models/Order.php',
    endpoint: 'Eloquent Query · Eager Loaded',
    code: [
      'public function scopeVerifiedWithItems($query)',
      '{',
      "  return $query->with(['items.product', 'customer:id,name'])",
      "    ->where('payment_status', 'paid')",
      '    ->latest();',
      '}',
    ],
    response: [
      'SQL · 3 indexed queries · 6.4ms',
      'Loaded 24 order records with zero N+1 queries',
    ],
  },
  {
    id: 'queue',
    file: 'app/Jobs/ProcessCheckout.php',
    endpoint: 'php artisan queue:work --tries=3',
    code: [
      'public function handle(PaymentGateway $gateway): void',
      '{',
      '  DB::transaction(function () use ($gateway) {',
      '    $gateway->capture($this->order->payment_intent);',
      '    $this->order->markFulfilled();',
      '  });',
      '}',
    ],
    response: [
      '[200] App\\Jobs\\ProcessCheckout ......... DONE (18.2ms)',
      'Inventory synced & receipt queued via Redis',
    ],
  },
] as const;

export function CodeKingdomWorld() {
  const { worldData, character, setCurrentSection, playSfx } = useGame();
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [screenshotIdx, setScreenshotIdx] = useState(0);
  const [activeCodeTab, setActiveCodeTab] = useState<string>('routes');
  const [simRunning, setSimRunning] = useState(false);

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

  const categories = ['All', ...Array.from(new Set(skills.map((s) => s.category ?? 'Backend')))];
  const filteredSkills =
    skillFilter === 'All' ? skills : skills.filter((s) => (s.category ?? 'Backend') === skillFilter);

  const onEnter = (id: string) => () => setCurrentSection(id);

  const openProjectModal = (proj: Project) => {
    playSfx('select');
    setScreenshotIdx(0);
    setSelectedProject(proj);
  };

  const currentTab = LARAVEL_TABS.find((t) => t.id === activeCodeTab) ?? LARAVEL_TABS[0];

  const triggerSim = () => {
    playSfx('select');
    setSimRunning(true);
    setTimeout(() => setSimRunning(false), 750);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-zinc-900 dark:text-zinc-900 dark:text-zinc-100 transition-colors duration-300 relative overflow-x-hidden">
      {/* 1. HERO */}
      <WorldHero
        accent={ACCENT}
        eyebrow={character.worldName}
        title={character.name}
        image={character.image}
        animatedVideo="/assets/characters/niki-cute-anim.mp4"
        tagline={worldData.heroTagline}
        description={worldData.heroDescription}
        scene={<CodeKingdomScene />}
        primary={{ label: 'Explore Projects', target: 'projects' }}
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
          { label: 'Architecture', value: 'Laravel & MVC' },
          { label: 'Applications', value: `${projects.length} Shipped` },
          { label: 'Core Skills', value: `${skills.length} Technologies` },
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
          title="Engineering Skills"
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

        {/* Interactive Laravel Architecture Studio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 rounded-3xl surface-card overflow-hidden border border-black/[0.08] dark:border-white/[0.08]"
          style={{ ['--spot-color' as string]: ACCENT }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-black/[0.07] dark:border-white/[0.07] bg-black/[0.025] dark:bg-white/[0.025]">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex flex-wrap gap-1">
                {LARAVEL_TABS.map((tab) => {
                  const active = tab.id === activeCodeTab;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        playSfx('select');
                        setActiveCodeTab(tab.id);
                      }}
                      className={`px-3 py-1 rounded-lg font-mono text-[11px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-black/[0.08] dark:bg-white/[0.1] text-zinc-950 dark:text-white font-semibold'
                          : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                      }`}
                    >
                      {tab.file}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={triggerSim}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold text-[#07070a] transition-transform active:scale-95 cursor-pointer"
              style={{ backgroundColor: ACCENT }}
            >
              <Play size={11} className={simRunning ? 'animate-pulse' : ''} />
              {simRunning ? 'Dispatching...' : 'Simulate'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-5 sm:p-6 font-mono text-xs leading-relaxed overflow-x-auto border-b lg:border-b-0 lg:border-r border-black/[0.07] dark:border-white/[0.07]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-1"
                >
                  {currentTab.code.map((line, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="select-none text-zinc-400 dark:text-zinc-600 w-4 text-right">
                        {i + 1}
                      </span>
                      <span className="text-zinc-800 dark:text-zinc-200 whitespace-pre">
                        {line}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5 p-5 sm:p-6 bg-black/[0.02] dark:bg-[#09090c]/60 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Runtime Output
                  </span>
                  <span
                    className="font-mono text-[10px] px-2 py-0.5 rounded-full border"
                    style={{
                      borderColor: `${ACCENT}40`,
                      color: ACCENT,
                      backgroundColor: `${ACCENT}12`,
                    }}
                  >
                    {currentTab.endpoint}
                  </span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentTab.id}-${simRunning}`}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-2 font-mono text-xs"
                  >
                    {currentTab.response.map((line, i) => (
                      <p
                        key={i}
                        className={
                          i === 0
                            ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                            : 'text-zinc-600 dark:text-zinc-400'
                        }
                      >
                        {line}
                      </p>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-5 pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between font-mono text-[10px] text-zinc-500">
                <span>Laravel 11 · PHP 8.3</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Healthy
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-2xl surface-card surface-card-hover p-5 flex flex-col justify-between overflow-hidden"
              style={{ ['--spot-color' as string]: ACCENT }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400">
                    <Terminal size={11} style={{ color: ACCENT }} />
                    {skill.category ?? 'Backend'}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                  {skill.name}
                </h3>

                {skill.description && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {skill.description}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-black/[0.06] dark:border-white/[0.05] flex items-center justify-between">
                <span className="font-mono text-[10px] text-zinc-500 truncate">
                  app/{(skill.category ?? 'Core').toLowerCase()}/{skill.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                </span>
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: ACCENT, boxShadow: `0 0 10px ${ACCENT}` }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 4. STACK */}
      <motion.section
        id="technologies"
        onViewportEnter={onEnter('technologies')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
      >
        <SectionHeader
          eyebrow="Ecosystem"
          title="Full-Stack Technologies"
          description="Production-proven architecture layers powering scalable web applications."
          accent={ACCENT}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {toolsOrTech.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl surface-card surface-card-hover p-5 flex flex-col justify-between"
              style={{ ['--spot-color' as string]: ACCENT }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider border"
                    style={{
                      backgroundColor: `${ACCENT}12`,
                      borderColor: `${ACCENT}30`,
                      color: ACCENT,
                    }}
                  >
                    {tech.badge ?? tech.category}
                  </span>
                  <Layers size={14} className="text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors" />
                </div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                  {tech.name}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {tech.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.05] flex items-center justify-between font-mono text-[10px] text-zinc-500">
                <span>{tech.category}</span>
                <span>LAYER {String(idx + 1).padStart(2, '0')}</span>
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
          title="Featured Applications"
          accent={ACCENT}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((proj, idx) => (
            <div
              key={proj.id}
              onClick={() => openProjectModal(proj)}
              className="group rounded-2xl surface-card surface-card-hover p-6 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Browser / IDE Mockup Header */}
                <div className="rounded-xl bg-black/[0.025] dark:bg-white/[0.025] border border-black/[0.07] dark:border-white/[0.06] p-4 mb-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500/75" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/75" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/75" />
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500">
                      <Globe size={10} style={{ color: ACCENT }} />
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-zinc-700 dark:text-zinc-300 truncate">
                    {proj.screenshots?.[0]?.title ?? proj.title}
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                    {proj.roleImpact ?? 'Laravel Full-Stack System'}
                  </p>
                </div>

                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-zinc-950 dark:group-hover:text-zinc-950 dark:hover:text-white">
                  {proj.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                  {proj.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {proj.technologies.map((tech) => (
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
                <span>Inspect architecture</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: ACCENT }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Project Architecture Modal */}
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
                className="max-w-2xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#111114] p-6 sm:p-8 relative shadow-2xl"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-1.5 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.06] dark:bg-white/[0.06] transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>

                <p className="font-mono text-xs uppercase tracking-wider mb-1.5" style={{ color: ACCENT }}>
                  Project 0{selectedProject.missionLevel ?? 1}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                {/* Clean Minimal Interactive Preview */}
                {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
                  <div className="mb-6 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.02] p-4 sm:p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                        <span className="ml-2 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                          Module {screenshotIdx + 1} of {selectedProject.screenshots.length}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() =>
                            setScreenshotIdx((i) =>
                              i === 0 ? selectedProject.screenshots!.length - 1 : i - 1
                            )
                          }
                          className="p-1.5 rounded-lg border border-black/[0.09] dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.05] dark:bg-white/[0.05] cursor-pointer"
                          aria-label="Previous module"
                        >
                          <ChevronLeft size={14} />
                        </button>
                        <button
                          onClick={() =>
                            setScreenshotIdx((i) =>
                              (i + 1) % selectedProject.screenshots!.length
                            )
                          }
                          className="p-1.5 rounded-lg border border-black/[0.09] dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-black/[0.05] dark:bg-white/[0.05] cursor-pointer"
                          aria-label="Next module"
                        >
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>

                    {(() => {
                      const shot = selectedProject.screenshots[screenshotIdx];
                      return (
                        <div className="rounded-lg p-4 bg-zinc-50 dark:bg-[#09090b] border border-black/[0.07] dark:border-white/[0.06]">
                          <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
                            {shot.title}
                          </h4>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">
                            {shot.caption}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {shot.highlights.map((h) => (
                              <span
                                key={h}
                                className="text-[11px] font-mono px-2.5 py-0.5 rounded-md border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03]"
                                style={{ color: ACCENT }}
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                  Key Features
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

                {(selectedProject.liveUrl && selectedProject.liveUrl !== '#') ||
                (selectedProject.githubUrl && selectedProject.githubUrl !== '#') ? (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {selectedProject.liveUrl && selectedProject.liveUrl !== '#' && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-zinc-950"
                        style={{ backgroundColor: ACCENT }}
                      >
                        <ExternalLink size={13} /> Live Demo
                      </a>
                    )}
                    {selectedProject.githubUrl && selectedProject.githubUrl !== '#' && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium border border-black/10 dark:border-white/10 text-zinc-800 dark:text-zinc-200 hover:bg-black/[0.05] dark:bg-white/[0.05]"
                      >
                        <Code2 size={13} /> Source Code
                      </a>
                    )}
                  </div>
                ) : null}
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
        roleLabel="Full-Stack Laravel"
        onEnter={onEnter('contact')}
      />

      <footer className="max-w-6xl mx-auto px-5 sm:px-8 py-8 border-t border-black/[0.07] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
        <span>{character.name} · {character.worldName}</span>
        <span className="font-mono">&copy; {CURRENT_YEAR}</span>
      </footer>
    </div>
  );
}

export default CodeKingdomWorld;
