import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Cpu, Database, Sparkles, Terminal, X } from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { DataUniverseScene } from './DataUniverseScene';
import { WorldHero } from '../../components/worlds/WorldHero';
import {
  SectionHeader,
  AboutSection,
  ExperienceSection,
  CredentialsSection,
  ContactSection,
} from '../../components/worlds/PortfolioShared';
import type { Project } from '../../types';

const ACCENT = '#a78bfa';
const CURRENT_YEAR = new Date().getFullYear();

const PIPELINE_STAGES = [
  {
    id: 'ingest',
    step: '01',
    title: 'Ingest & SQL',
    tools: ['SQL', 'PostgreSQL', 'Pandas'],
    code: [
      'SELECT customer_id, COUNT(order_id) AS freq,',
      '       AVG(total_amount) OVER (PARTITION BY segment) AS seg_avg',
      'FROM warehouse.events WHERE event_ts >= CURRENT_DATE - 90;',
    ],
    output: 'Extracted 148,200 rows · 14 columns · 0 schema mismatches',
  },
  {
    id: 'clean',
    step: '02',
    title: 'Clean & Features',
    tools: ['Pandas', 'NumPy', 'Statistics'],
    code: [
      "df['tenure_months'] = df['tenure_days'].div(30).clip(lower=0)",
      "df['spend_ratio'] = df['monthly_spend'] / (df['seg_avg'] + 1e-6)",
      'df = df.drop_duplicates(subset=["customer_id"]).fillna(median_map)',
    ],
    output: 'Imputed 1.8% missing values · Engineered 12 behavioral features',
  },
  {
    id: 'train',
    step: '03',
    title: 'Train & Validate',
    tools: ['Scikit-learn', 'Prophet', 'TensorFlow'],
    code: [
      'pipe = Pipeline([("scaler", StandardScaler()), ("clf", GradientBoostingClassifier())])',
      'scores = cross_val_score(pipe, X_train, y_train, cv=5, scoring="roc_auc")',
      'pipe.fit(X_train, y_train)',
    ],
    output: '5-fold CV complete · Feature importance ranked & serialized',
  },
  {
    id: 'visualize',
    step: '04',
    title: 'Insights & API',
    tools: ['Plotly', 'Matplotlib', 'Flask'],
    code: [
      'fig = px.bar(importance_df, x="weight", y="feature", orientation="h")',
      '@app.post("/predict")',
      'def predict(payload: dict): return {"risk_tier": model.predict(payload)}',
    ],
    output: 'Interactive Plotly report & inference endpoint ready',
  },
] as const;

export function DataUniverseWorld() {
  const { worldData, character, setCurrentSection, playSfx } = useGame();
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeChartView, setActiveChartView] = useState<'pipeline' | 'domains' | 'stack'>('pipeline');
  const [activeStage, setActiveStage] = useState<string>('ingest');

  const techFrequency = useMemo(() => {
    if (!worldData) return [];
    const counts = new Map<string, number>();
    worldData.projects.forEach((p) => {
      p.technologies.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
    });
    return Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
      }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [worldData]);

  const skillDomains = useMemo(() => {
    if (!worldData) return [];
    const grouped = new Map<string, typeof worldData.skills>();
    worldData.skills.forEach((s) => {
      const cat = s.category ?? 'Core';
      const list = grouped.get(cat) ?? [];
      list.push(s);
      grouped.set(cat, list);
    });
    return Array.from(grouped.entries()).map(([category, items]) => ({
      category,
      items,
    }));
  }, [worldData]);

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
        scene={<DataUniverseScene />}
        primary={{ label: 'Explore Projects', target: 'projects' }}
        secondary={{ label: 'View Analytics', target: 'research' }}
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
          { label: 'Focus', value: 'ML & Analytics' },
          { label: 'Pipelines', value: `${projects.length} Case Studies` },
          { label: 'Credentials', value: `${certifications.length} Verified` },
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
          title="Data Science & ML Skills"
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] text-zinc-500">
                    In [{String(idx + 1).padStart(2, '0')}]:
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-md font-mono text-[10px] uppercase tracking-wider border"
                    style={{
                      backgroundColor: `${ACCENT}12`,
                      borderColor: `${ACCENT}30`,
                      color: ACCENT,
                    }}
                  >
                    {skill.category ?? 'Core'}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                  {skill.name}
                </h3>
                {skill.description && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {skill.description}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.05] flex items-center justify-between font-mono text-[10px] text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <Sparkles size={11} style={{ color: ACCENT }} />
                  Notebook Ready
                </span>
                <span className="text-zinc-400">#{idx + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 4. TECHNOLOGIES */}
      <motion.section
        id="technologies"
        onViewportEnter={onEnter('technologies')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
      >
        <SectionHeader
          eyebrow="Ecosystem"
          title="Scientific & Analytical Stack"
          description="Core libraries, query engines, and ML frameworks powering reproducible workflows."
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
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.07] text-zinc-700 dark:text-zinc-300">
                    {tech.badge ?? tech.category}
                  </span>
                  <Cpu size={14} className="text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors" />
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
                <span>NODE {String(idx + 1).padStart(2, '0')}</span>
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
          title="Data Science & ML Projects"
          accent={ACCENT}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((proj, idx) => (
            <div
              key={proj.id}
              onClick={() => {
                playSfx('select');
                setSelectedProject(proj);
              }}
              className="group rounded-2xl surface-card surface-card-hover p-6 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-zinc-500">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400 capitalize">
                    {proj.status}
                  </span>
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
                <span>Inspect methodology</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: ACCENT }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Project Methodology Modal */}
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
                  Pipeline Architecture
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
                    Outcome: {selectedProject.roleImpact}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* 6. ANALYTICS */}
      <motion.section
        id="research"
        onViewportEnter={onEnter('research')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-5 sm:px-8 max-w-6xl mx-auto border-t border-black/[0.07] dark:border-white/[0.06]"
      >
        <SectionHeader
          eyebrow="Telemetry & Studio"
          title="ML Pipeline & Capability Matrix"
          description="Interactive end-to-end data science workflow, domain coverage, and project stack distribution."
          accent={ACCENT}
          action={
            <div className="inline-flex p-1 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.08] dark:border-white/[0.07]">
              <button
                onClick={() => {
                  playSfx('select');
                  setActiveChartView('pipeline');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeChartView === 'pipeline'
                    ? 'bg-black/[0.08] text-zinc-950 dark:bg-white/[0.1] dark:text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                ML Pipeline
              </button>
              <button
                onClick={() => {
                  playSfx('select');
                  setActiveChartView('domains');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeChartView === 'domains'
                    ? 'bg-black/[0.08] text-zinc-950 dark:bg-white/[0.1] dark:text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                Domain Map
              </button>
              <button
                onClick={() => {
                  playSfx('select');
                  setActiveChartView('stack');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeChartView === 'stack'
                    ? 'bg-black/[0.08] text-zinc-950 dark:bg-white/[0.1] dark:text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                Project Stack
              </button>
            </div>
          }
        />

        <div className="rounded-3xl surface-card p-6 sm:p-8" style={{ ['--spot-color' as string]: ACCENT }}>
          {activeChartView === 'pipeline' ? (
            (() => {
              const currentStage =
                PIPELINE_STAGES.find((st) => st.id === activeStage) ?? PIPELINE_STAGES[0];
              return (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {PIPELINE_STAGES.map((stage) => {
                      const active = stage.id === currentStage.id;
                      return (
                        <button
                          key={stage.id}
                          onClick={() => {
                            playSfx('select');
                            setActiveStage(stage.id);
                          }}
                          className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                            active
                              ? 'bg-black/[0.05] dark:bg-white/[0.06] border-black/20 dark:border-white/20'
                              : 'bg-black/[0.015] dark:bg-white/[0.015] border-black/[0.07] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/15'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span
                              className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md"
                              style={{
                                backgroundColor: active ? ACCENT : `${ACCENT}18`,
                                color: active ? '#07070a' : ACCENT,
                              }}
                            >
                              STAGE {stage.step}
                            </span>
                            {active && (
                              <span
                                className="w-2 h-2 rounded-full animate-pulse"
                                style={{ backgroundColor: ACCENT }}
                              />
                            )}
                          </div>
                          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {stage.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStage.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="rounded-2xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-[#09090c]/70 p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                          <Terminal size={13} style={{ color: ACCENT }} />
                          notebook_cell_{currentStage.step}.py
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {currentStage.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-2.5 py-0.5 rounded-md font-mono text-[10px] border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.03] dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="font-mono text-xs space-y-1.5 text-zinc-800 dark:text-zinc-200 overflow-x-auto pb-4 border-b border-black/[0.07] dark:border-white/[0.07]">
                        {currentStage.code.map((line, i) => (
                          <div key={i} className="flex gap-4">
                            <span className="select-none text-zinc-400 dark:text-zinc-600">
                              {i + 1}
                            </span>
                            <span className="whitespace-pre">{line}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 flex items-center justify-between gap-2 font-mono text-xs">
                        <span className="text-emerald-600 dark:text-emerald-400">
                          Out [{currentStage.step}]: {currentStage.output}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              );
            })()
          ) : activeChartView === 'domains' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {skillDomains.map((domain) => (
                <div
                  key={domain.category}
                  className="rounded-xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/[0.07] dark:border-white/[0.06] p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                      <Database size={13} style={{ color: ACCENT }} />
                      {domain.category}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {domain.items.length} {domain.items.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {domain.items.map((item) => (
                      <span
                        key={item.name}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.07] text-zinc-800 dark:text-zinc-200"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {techFrequency.map((item) => (
                <div key={item.name} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">{item.name}</span>
                    <span className="font-mono text-zinc-600 dark:text-zinc-400 tabular-nums">
                      {item.count}/{projects.length} projects
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    {Array.from({ length: Math.max(1, projects.length) }).map((_, i) => (
                      <div
                        key={i}
                        className="h-1.5 flex-1 rounded-full transition-colors"
                        style={{
                          backgroundColor: i < item.count ? ACCENT : 'rgba(128,128,128,0.18)',
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* 7. EXPERIENCE */}
      <ExperienceSection
        experience={experience}
        accent={ACCENT}
        onEnter={onEnter('experience')}
      />

      {/* 8 & 9. EDUCATION & CERTIFICATIONS */}
      <CredentialsSection
        education={education}
        certifications={certifications}
        accent={ACCENT}
        onEnterEducation={onEnter('education')}
        onEnterCertifications={onEnter('certifications')}
      />

      {/* 10. CONTACT */}
      <ContactSection
        contactEmail={contactEmail}
        contactLinks={contactLinks}
        accent={ACCENT}
        roleLabel="Data Science & ML"
        onEnter={onEnter('contact')}
      />

      <footer className="max-w-6xl mx-auto px-5 sm:px-8 py-8 border-t border-black/[0.07] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
        <span>{character.name} · {character.worldName}</span>
        <span className="font-mono">&copy; {CURRENT_YEAR}</span>
      </footer>
    </div>
  );
}

export default DataUniverseWorld;
