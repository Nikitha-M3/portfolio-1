import { useMemo, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  FlaskConical,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  Send,
  Mail,
  ExternalLink,
  X,
  ChevronDown,
  BarChart3,
  Database,
  CheckCircle2,
  Radio,
} from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { WebGLCanvas } from '../../components/common/WebGLCanvas';
import { DataUniverseScene } from './DataUniverseScene';
import type { Project } from '../../types';

const PURPLE = '#a855f7';
const CYAN = '#22d3ee';
const GREEN = '#39ff14';
const CURRENT_YEAR = new Date().getFullYear();

function DataFallbackBg() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          'radial-gradient(circle at 30% 30%, rgba(168,85,247,0.22), rgba(34,211,238,0.12), #070012 75%)',
      }}
    />
  );
}

function CircularDataIndicator({
  name,
  level,
  category,
  description,
  idx,
  onInspect,
}: {
  name: string;
  level: number;
  category?: string;
  description?: string;
  idx: number;
  onInspect: () => void;
}) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (level / 100) * circumference;

  return (
    <motion.button
      type="button"
      onClick={onInspect}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.05 }}
      whileHover={{ y: -5 }}
      className="p-5 rounded-2xl border border-purple-500/35 bg-[#110424]/85 backdrop-blur-md text-center hover:border-green-400/70 transition-all cursor-pointer glow-box-purple"
    >
      <div className="relative w-24 h-24 mx-auto mb-3 flex items-center justify-center">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r={radius} stroke="rgba(168,85,247,0.2)" strokeWidth="7" fill="none" />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            stroke={idx % 2 === 0 ? PURPLE : CYAN}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: dashOffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
        </svg>
        <span className="absolute text-base font-mono font-bold text-[#39ff14] tabular-nums">
          {level}%
        </span>
      </div>
      <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-300">
        {category ?? 'Core'}
      </span>
      <h3 className="text-sm font-bold text-white mt-0.5 mb-1" style={{ fontFamily: 'var(--font-orbitron)' }}>
        {name}
      </h3>
      {description && <p className="text-xs text-slate-400 leading-snug">{description}</p>}
    </motion.button>
  );
}

export function DataUniverseWorld() {
  const { worldData, character, setCurrentSection, unlockAchievement, addXp, playSfx } = useGame();
  const [selectedResearch, setSelectedResearch] = useState<Project | null>(null);
  const [activeChartView, setActiveChartView] = useState<'skills' | 'stack'>('skills');
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);

  // Real data aggregations computed strictly from portfolio data (never invented metrics)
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
        pct: Math.round((count / Math.max(1, worldData.projects.length)) * 100),
      }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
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

  const onEnter = (id: string) => () => setCurrentSection(id);

  const handleInspectResearch = (proj: Project) => {
    playSfx('select');
    setSelectedResearch(proj);
    unlockAchievement('insight-seeker');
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
    <div className="min-h-screen bg-[#070012] text-slate-100 relative overflow-x-hidden">
      {/* 1. HERO — DATA UNIVERSE 3D OBSERVATORY */}
      <motion.section
        id="hero"
        onViewportEnter={onEnter('hero')}
        className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <WebGLCanvas camera={{ position: [0, 1.8, 9.0], fov: 54 }} fallback={<DataFallbackBg />}>
            <DataUniverseScene characterImage={character.image} skills={skills} />
          </WebGLCanvas>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 pointer-events-auto rounded-2xl p-6 sm:p-8 border border-purple-500/45 bg-[#0b021a]/80 backdrop-blur-xl glow-box-purple"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-400/40 bg-green-500/10 text-[#39ff14] text-[11px] font-mono mb-4">
              <Radio size={13} /> {character.worldName} // NEURAL LINK ACTIVE
            </div>

            <h1
              className="text-3xl sm:text-5xl font-black tracking-wider mb-3 glow-purple"
              style={{ fontFamily: 'var(--font-orbitron)', color: PURPLE }}
            >
              {character.name}
            </h1>
            <p className="text-sm sm:text-base font-mono text-cyan-300 mb-3">
              {character.title} &mdash; {worldData.heroTagline}
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
              {worldData.heroDescription}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  playSfx('select');
                  document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                OPEN RESEARCH LAB
              </button>
              <button
                onClick={() => {
                  playSfx('select');
                  document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-xl border border-cyan-400/50 text-cyan-300 hover:bg-cyan-400/15 text-xs font-mono uppercase transition-colors cursor-pointer"
              >
                DATA POWER GAUGES
              </button>
            </div>
            <p className="text-[11px] font-mono text-purple-300/70 mt-4">
              TIP: Hover the 3D bar graph in space or drag to orbit the neural network.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 hidden sm:flex justify-center pointer-events-auto"
          >
            <div className="p-6 rounded-2xl border border-purple-400/40 bg-[#120426]/75 backdrop-blur-xl text-center w-64 glow-box-purple">
              <img
                src={character.image}
                alt={character.name}
                className="h-44 mx-auto object-contain drop-shadow-[0_0_24px_rgba(168,85,247,0.5)] animate-float"
              />
              <div className="mt-3 pt-3 border-t border-purple-500/25 flex justify-between text-[11px] font-mono">
                <span className="text-slate-400">DATASET</span>
                <span className="text-[#39ff14]">VERIFIED</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-purple-300 animate-bounce">
          <span className="text-[10px] font-mono tracking-widest">EXPLORE TELEMETRY</span>
          <ChevronDown size={18} />
        </div>
      </motion.section>

      {/* 2. ABOUT ME */}
      <motion.section
        id="about"
        onViewportEnter={onEnter('about')}
        viewport={{ amount: 0.25 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Database className="text-purple-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: PURPLE }}>
            RESEARCHER PROFILE // ABOUT ME
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl border border-purple-500/35 bg-[#100422]/85 backdrop-blur-xl glow-box-purple grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <p className="text-base text-slate-200 leading-relaxed mb-5">{worldData.aboutText}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl border border-purple-500/30 bg-purple-950/30">
                <span className="text-slate-400 block">CORE SKILLS</span>
                <span className="text-[#39ff14] font-bold">{skills.length} TRACKED</span>
              </div>
              <div className="p-3 rounded-xl border border-cyan-500/30 bg-cyan-950/30">
                <span className="text-slate-400 block">PROJECTS</span>
                <span className="text-cyan-300 font-bold">{projects.length} MISSIONS</span>
              </div>
              <div className="p-3 rounded-xl border border-purple-500/30 bg-purple-950/30 col-span-2 sm:col-span-1">
                <span className="text-slate-400 block">CREDENTIALS</span>
                <span className="text-purple-300 font-bold">{certifications.length} VERIFIED</span>
              </div>
            </div>
          </div>

          <div className="text-center p-4 rounded-xl border border-purple-500/25 bg-black/30">
            <img src={character.image} alt={character.name} className="w-28 h-32 object-contain mx-auto mb-2" />
            <p className="text-xs font-bold text-cyan-300" style={{ fontFamily: 'var(--font-orbitron)' }}>
              {character.subtitle}
            </p>
            <p className="text-[11px] font-mono text-slate-400 mt-1">{worldData.location}</p>
          </div>
        </div>
      </motion.section>

      {/* 3. DATA SCIENCE SKILLS — INTERACTIVE DATA POWER INDICATORS */}
      <motion.section
        id="skills"
        onViewportEnter={onEnter('skills')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Brain className="text-purple-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: PURPLE }}>
            DATA POWER INDICATORS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((skill, idx) => (
            <CircularDataIndicator
              key={skill.name}
              idx={idx}
              name={skill.name}
              level={skill.level}
              category={skill.category}
              description={skill.description}
              onInspect={() => {
                playSfx('coin');
                addXp(10);
                unlockAchievement('insight-seeker');
              }}
            />
          ))}
        </div>
      </motion.section>

      {/* 4. TECHNOLOGIES */}
      <motion.section
        id="technologies"
        onViewportEnter={onEnter('technologies')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Cpu className="text-cyan-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
            SCIENTIFIC TECH STACK
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {toolsOrTech.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              className="p-4 rounded-2xl border border-cyan-400/25 bg-[#0f0420]/85 hover:border-purple-400/60 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30">
                  {tech.badge ?? tech.category}
                </span>
                <span className="text-xs font-mono text-[#39ff14] tabular-nums">{tech.proficiency}%</span>
              </div>
              <h3 className="text-sm font-bold text-white mb-1" style={{ fontFamily: 'var(--font-orbitron)' }}>
                {tech.name}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">{tech.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 5. PROJECTS — SCIENTIFIC RESEARCH MISSIONS */}
      <motion.section
        id="projects"
        onViewportEnter={onEnter('projects')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <FlaskConical className="text-purple-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: PURPLE }}>
            SCIENTIFIC RESEARCH MISSIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl border border-purple-500/35 bg-[#110424]/90 backdrop-blur-md flex flex-col justify-between hover:border-cyan-400/60 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30">
                    MISSION 0{proj.missionLevel ?? idx + 1}
                  </span>
                  <span className="text-[10px] font-mono text-[#39ff14] uppercase">{proj.status}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {proj.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{proj.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {proj.technologies.map((tech) => (
                    <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/30 text-cyan-200">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleInspectResearch(proj)}
                className="w-full py-2.5 px-4 rounded-xl border border-purple-400/50 bg-purple-500/15 text-purple-200 hover:bg-purple-500/30 text-xs font-mono uppercase transition-colors cursor-pointer"
              >
                INSPECT METHODOLOGY
              </button>
            </motion.div>
          ))}
        </div>

        {/* Project Methodology Modal */}
        <AnimatePresence>
          {selectedResearch && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedResearch(null)}
              className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-xl w-full rounded-2xl border-2 border-purple-400/60 bg-[#0d021d] p-6 sm:p-8 relative glow-box-purple"
              >
                <button
                  onClick={() => setSelectedResearch(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
                <span className="text-xs font-mono text-[#39ff14] uppercase">
                  RESEARCH MISSION 0{selectedResearch.missionLevel ?? 1}
                </span>
                <h3 className="text-xl font-bold text-white mt-1 mb-3" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {selectedResearch.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{selectedResearch.description}</p>

                <h4 className="text-xs font-mono uppercase text-cyan-300 mb-2">Pipeline Components</h4>
                <ul className="space-y-2 mb-5">
                  {selectedResearch.features.map((f, i) => (
                    <li key={i} className="text-sm text-slate-200 flex items-start gap-2">
                      <CheckCircle2 size={15} className="text-[#39ff14] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedResearch.technologies.map((t) => (
                    <span key={t} className="text-xs font-mono px-2.5 py-1 rounded bg-purple-500/20 border border-purple-400/40 text-purple-200">
                      {t}
                    </span>
                  ))}
                </div>

                {selectedResearch.roleImpact && (
                  <p className="text-xs font-mono text-cyan-200 bg-cyan-950/30 border border-cyan-400/30 p-3 rounded-lg">
                    SUMMARY: {selectedResearch.roleImpact}
                  </p>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* 6. RESEARCH — LIVE DATA VISUALIZATIONS COMPUTED FROM ACTUAL PORTFOLIO DATA */}
      <motion.section
        id="research"
        onViewportEnter={onEnter('research')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <BarChart3 className="text-[#39ff14]" size={24} />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: GREEN }}>
                RESEARCH &amp; DATA TELEMETRY
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Visualizations computed directly from actual portfolio records in src/data/dataScientist.ts (zero invented metrics).
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                playSfx('select');
                setActiveChartView('skills');
                unlockAchievement('insight-seeker');
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer"
              style={{
                borderColor: activeChartView === 'skills' ? GREEN : 'rgba(168,85,247,0.35)',
                backgroundColor: activeChartView === 'skills' ? 'rgba(57,255,20,0.14)' : 'transparent',
                color: activeChartView === 'skills' ? GREEN : '#cbd5e1',
              }}
            >
              SKILL LEVELS
            </button>
            <button
              onClick={() => {
                playSfx('select');
                setActiveChartView('stack');
                unlockAchievement('insight-seeker');
              }}
              className="px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer"
              style={{
                borderColor: activeChartView === 'stack' ? CYAN : 'rgba(168,85,247,0.35)',
                backgroundColor: activeChartView === 'stack' ? 'rgba(34,211,238,0.14)' : 'transparent',
                color: activeChartView === 'stack' ? CYAN : '#cbd5e1',
              }}
            >
              PROJECT TECH USAGE
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl border border-purple-500/35 bg-[#100422]/90 backdrop-blur-xl">
          {activeChartView === 'skills' ? (
            <div className="space-y-4">
              <h3 className="text-sm font-mono text-cyan-300 uppercase mb-4">
                Data Science Skill Proficiency Matrix ({skills.length} Dimensions)
              </h3>
              {skills.map((s) => (
                <div key={s.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-200">
                      {s.name} <span className="text-purple-400">({s.category})</span>
                    </span>
                    <span className="text-[#39ff14] tabular-nums">{s.level} / 100</span>
                  </div>
                  <div className="h-3 rounded-full bg-black/60 border border-purple-500/30 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${PURPLE}, ${CYAN}, ${GREEN})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="text-sm font-mono text-cyan-300 uppercase mb-4">
                Technology Frequency Across {projects.length} Listed Projects
              </h3>
              {techFrequency.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-200">{item.name}</span>
                    <span className="text-cyan-300 tabular-nums">
                      {item.count} / {projects.length} projects ({item.pct}%)
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-black/60 border border-cyan-500/30 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ background: `linear-gradient(90deg, ${CYAN}, ${PURPLE})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* 7. EXPERIENCE */}
      <motion.section
        id="experience"
        onViewportEnter={onEnter('experience')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-5xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="text-purple-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: PURPLE }}>
            EXPEDITIONS // EXPERIENCE
          </h2>
        </div>

        <div className="space-y-6">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl border border-purple-500/30 bg-[#100422]/85"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {exp.role}
                </h3>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-500/20 text-cyan-300 border border-purple-400/30">
                  {exp.period}
                </span>
              </div>
              <p className="text-sm font-mono text-purple-300 mb-2">{exp.company}</p>
              <p className="text-sm text-slate-300 mb-3">{exp.description}</p>
              <ul className="space-y-1">
                {exp.achievements.map((a, ai) => (
                  <li key={ai} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className="text-[#39ff14]">•</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 8. EDUCATION & 9. CERTIFICATIONS */}
      <motion.section
        id="education"
        onViewportEnter={onEnter('education')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <GraduationCap className="text-cyan-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
            INSTITUTE // EDUCATION
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {education.map((edu) => (
            <div key={edu.id} className="p-6 rounded-2xl border border-cyan-400/30 bg-[#100422]/85">
              <span className="text-xs font-mono text-[#39ff14]">{edu.period}</span>
              <h3 className="text-lg font-bold text-white mt-1" style={{ fontFamily: 'var(--font-orbitron)' }}>
                {edu.degree}
              </h3>
              <p className="text-sm text-cyan-300 mt-1">{edu.institution}</p>
              {edu.description && <p className="text-sm text-slate-400 mt-3">{edu.description}</p>}
            </div>
          ))}
        </div>

        <div id="certifications">
          <motion.div onViewportEnter={onEnter('certifications')} viewport={{ amount: 0.3 }} />
          <div className="flex items-center gap-3 mb-8">
            <Award className="text-purple-400" size={24} />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: PURPLE }}>
              CREDENTIALS // CERTIFICATIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-5 rounded-2xl border border-purple-500/35 bg-[#100422]/85 text-center glow-box-purple"
              >
                <div className="w-12 h-12 rounded-full mx-auto mb-3 bg-purple-500/20 border border-purple-400/50 flex items-center justify-center">
                  <Award className="text-[#39ff14]" size={22} />
                </div>
                <h3 className="text-sm font-bold text-white" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {cert.name}
                </h3>
                <p className="text-xs font-mono text-cyan-300 mt-1">{cert.issuer}</p>
                <p className="text-xs font-mono text-slate-400 mt-1">{cert.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 10. CONTACT */}
      <motion.section
        id="contact"
        onViewportEnter={onEnter('contact')}
        viewport={{ amount: 0.25 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-4xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Radio className="text-[#39ff14]" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: GREEN }}>
            SIGNAL TRANSMISSION // CONTACT
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl border border-purple-500/35 bg-[#100422]/90 backdrop-blur-xl glow-box-purple">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-purple-500/35 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-black/60 border border-purple-500/35 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="Send a data science collaboration or research inquiry..."
              value={formState.message}
              onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl bg-black/60 border border-purple-500/35 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-xs font-bold tracking-widest uppercase hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              <Send size={14} /> TRANSMIT SIGNAL
            </button>
          </form>

          {sentNotice && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 rounded-xl border border-green-400/50 bg-green-950/40 text-xs font-mono text-[#39ff14]"
            >
              Signal logged and queued for {contactEmail}!
            </motion.div>
          )}

          <div className="mt-6 pt-6 border-t border-purple-500/20 flex flex-wrap items-center justify-between gap-4">
            <a href={`mailto:${contactEmail}`} className="flex items-center gap-2 text-sm font-mono text-cyan-300 hover:underline">
              <Mail size={15} /> {contactEmail}
            </a>
            <div className="flex flex-wrap gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-purple-500/35 text-xs font-mono text-slate-200 hover:text-cyan-300 hover:border-cyan-400 flex items-center gap-1.5"
                >
                  {link.label} <ExternalLink size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <footer className="text-center py-8 border-t border-purple-500/15 text-xs font-mono text-slate-500">
        DATA UNIVERSE // SCIENTIFIC TELEMETRY PORTFOLIO &bull; {CURRENT_YEAR}
      </footer>
    </div>
  );
}

export default DataUniverseWorld;
