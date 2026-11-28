import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Bug,
  Terminal,
  Target,
  CheckCircle2,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  Send,
  Mail,
  ExternalLink,
  X,
  Activity,
  ChevronDown,
  Zap,
  Crosshair,
} from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { WebGLCanvas } from '../../components/common/WebGLCanvas';
import { CyberTestingScene } from './CyberTestingScene';
import type { Project, TechItem } from '../../types';

const CYAN = '#00f0ff';
const BLUE = '#0a84ff';
const CURRENT_YEAR = new Date().getFullYear();

function CyberFallbackBg() {
  return (
    <div className="absolute inset-0 bg-[#050a14]">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0,240,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,132,255,0.2) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />
    </div>
  );
}

export function CyberTestingWorld() {
  const { worldData, character, setCurrentSection, unlockAchievement, addXp, playSfx } = useGame();
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [boostedSkill, setBoostedSkill] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<TechItem | null>(null);
  const [verifiedMissions, setVerifiedMissions] = useState<string[]>([]);
  const [selectedMission, setSelectedMission] = useState<Project | null>(null);
  const [bugsNeutralized, setBugsNeutralized] = useState(0);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);

  if (!worldData || !character) return null;

  const { skills, toolsOrTech, projects, experience, education, certifications, contactEmail, contactLinks } = worldData;
  const categories = ['All', ...Array.from(new Set(skills.map((s) => s.category ?? 'Core')))];
  const filteredSkills =
    skillFilter === 'All' ? skills : skills.filter((s) => (s.category ?? 'Core') === skillFilter);

  const handleSquashBug = () => {
    playSfx('unlock');
    setBugsNeutralized((n) => n + 1);
    addXp(25);
    unlockAchievement('bug-hunter');
  };

  const handleVerifyMission = (missionId: string) => {
    playSfx('mission');
    if (!verifiedMissions.includes(missionId)) {
      setVerifiedMissions((prev) => [...prev, missionId]);
      addXp(50);
    }
    unlockAchievement('bug-hunter');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    playSfx('mission');
    setSentNotice(true);
    unlockAchievement('comms-active');
    setFormState({ name: '', email: '', message: '' });
    window.setTimeout(() => setSentNotice(false), 5000);
  };

  const onEnter = (id: string) => () => setCurrentSection(id);

  return (
    <div className="min-h-screen bg-[#050a14] text-slate-100 relative overflow-x-hidden">
      {/* Subtle fixed cyber grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-15 z-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(0,240,255,0.16), transparent 45%), radial-gradient(circle at 80% 70%, rgba(10,132,255,0.16), transparent 45%)',
        }}
      />

      {/* 1. HERO / INTRODUCTION */}
      <motion.section
        id="hero"
        onViewportEnter={onEnter('hero')}
        className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <WebGLCanvas camera={{ position: [0, 2.0, 8.6], fov: 52 }} fallback={<CyberFallbackBg />}>
            <CyberTestingScene
              characterImage={character.image}
              scrollProgress={0}
              onBugSquash={handleSquashBug}
            />
          </WebGLCanvas>
        </div>

        {/* Hero HUD Overlay */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 pointer-events-auto bg-[#050a14]/75 backdrop-blur-md border border-cyan-400/35 p-6 sm:p-8 rounded-sm shadow-[0_0_35px_rgba(0,240,255,0.15)]"
            style={{ clipPath: 'polygon(0 0, 96% 0, 100% 10%, 100% 100%, 4% 100%, 0 90%)' }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-[11px] font-mono uppercase tracking-widest border border-cyan-400/40 bg-cyan-500/10 text-cyan-300">
              <Activity size={13} /> {character.worldName} // ONLINE
            </div>

            <h1
              className="text-3xl sm:text-5xl font-black tracking-wider mb-3 glow-cyan"
              style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}
            >
              {character.name}
            </h1>
            <p className="text-sm sm:text-base font-mono text-blue-300 mb-3 tracking-wide">
              &gt; {character.title} — {worldData.heroTagline}
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
              {worldData.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  playSfx('select');
                  document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-2.5 text-xs font-bold tracking-widest uppercase bg-cyan-400 text-slate-950 hover:bg-cyan-300 transition-colors cursor-pointer"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                INSPECT QA SYSTEMS
              </button>
              <button
                onClick={handleSquashBug}
                className="px-5 py-2.5 text-xs font-mono uppercase border border-pink-500/60 text-pink-300 hover:bg-pink-500/15 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Bug size={14} /> RUN BUG SWEEP ({bugsNeutralized})
              </button>
            </div>
            <p className="text-[11px] font-mono text-cyan-300/60 mt-4">
              TIP: Click the glowing pink 3D BUG drones in the cyber city or drag to orbit.
            </p>
          </motion.div>

          {/* Character Status Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 hidden sm:flex justify-center pointer-events-auto"
          >
            <div className="relative p-5 rounded-xl border border-cyan-400/35 bg-[#071326]/70 backdrop-blur-md text-center w-64 glow-box-cyan">
              <div className="text-[10px] font-mono text-cyan-300/70 tracking-widest mb-2 flex items-center justify-between">
                <span>OPERATOR SPRITE</span>
                <span className="text-emerald-400">ACTIVE</span>
              </div>
              <img
                src={character.image}
                alt={character.name}
                className="h-44 mx-auto object-contain drop-shadow-[0_0_24px_rgba(0,240,255,0.4)] animate-float"
              />
              <div className="mt-3 pt-3 border-t border-cyan-400/20 flex justify-between text-[11px] font-mono">
                <span className="text-slate-400">INTEGRITY</span>
                <span className="text-cyan-300">99.8%</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-cyan-400/70 animate-bounce">
          <span className="text-[10px] font-mono tracking-widest">SCROLL TO SCAN</span>
          <ChevronDown size={18} />
        </div>
      </motion.section>

      {/* 2. ABOUT ME */}
      <motion.section
        id="about"
        onViewportEnter={onEnter('about')}
        viewport={{ amount: 0.25 }}
        className="relative z-10 py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Shield className="text-cyan-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
            OPERATOR DOSSIER // ABOUT ME
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 p-6 sm:p-8 rounded-lg border border-cyan-400/30 bg-[#081326]/80 backdrop-blur-md glow-box-cyan">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-300/70 mb-4 pb-3 border-b border-cyan-400/20">
              <span>FILE: QA_PROFILE_01.LOG</span>
              <span>CLEARANCE: LEVEL_A</span>
            </div>
            <p className="text-slate-200 leading-relaxed text-base mb-6">{worldData.aboutText}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 rounded border border-cyan-400/20 bg-cyan-950/30">
                <span className="text-slate-400 block">SPECIALTY</span>
                <span className="text-cyan-300 font-bold">QA &amp; STLC</span>
              </div>
              <div className="p-3 rounded border border-blue-400/20 bg-blue-950/30">
                <span className="text-slate-400 block">MISSIONS</span>
                <span className="text-blue-300 font-bold">{projects.length} CLEARED</span>
              </div>
              <div className="p-3 rounded border border-cyan-400/20 bg-cyan-950/30 col-span-2 sm:col-span-1">
                <span className="text-slate-400 block">SECTOR</span>
                <span className="text-cyan-300 font-bold truncate">{worldData.location}</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-lg border border-blue-400/30 bg-[#081326]/80 backdrop-blur-md flex flex-col items-center justify-center text-center">
            <img src={character.image} alt={character.name} className="w-32 h-36 object-contain mb-3" />
            <h3 className="font-bold text-cyan-300 tracking-wider" style={{ fontFamily: 'var(--font-orbitron)' }}>
              {character.subtitle}
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-1">
              BUGS NEUTRALIZED: <span className="text-pink-400 font-bold">{bugsNeutralized}</span>
            </p>
          </div>
        </div>
      </motion.section>

      {/* 3. QA SKILLS — INTERACTIVE GAME POWER METERS */}
      <motion.section
        id="skills"
        onViewportEnter={onEnter('skills')}
        viewport={{ amount: 0.2 }}
        className="relative z-10 py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <Zap className="text-cyan-400" size={24} />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
              QA POWER METERS
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playSfx('select');
                  setSkillFilter(cat);
                }}
                className="px-3 py-1.5 text-xs font-mono uppercase rounded border transition-all cursor-pointer"
                style={{
                  borderColor: skillFilter === cat ? CYAN : 'rgba(0,240,255,0.2)',
                  backgroundColor: skillFilter === cat ? 'rgba(0,240,255,0.18)' : 'rgba(5,10,20,0.7)',
                  color: skillFilter === cat ? CYAN : '#94a3b8',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredSkills.map((skill, idx) => {
            const isBoosted = boostedSkill === skill.name;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => {
                  playSfx('coin');
                  setBoostedSkill(isBoosted ? null : skill.name);
                  addXp(10);
                }}
                className="p-5 rounded-lg border border-cyan-400/30 bg-[#081326]/85 backdrop-blur-md hover:border-cyan-300 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-blue-400 tracking-widest">
                      [{skill.category ?? 'CORE'}]
                    </span>
                    <h3 className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-orbitron)' }}>
                      {skill.name}
                    </h3>
                  </div>
                  <span className="text-lg font-mono font-bold text-cyan-300">
                    {skill.level}%
                  </span>
                </div>

                {/* Segmented Game Power Meter */}
                <div className="h-4 bg-slate-950 rounded-sm border border-cyan-400/30 p-0.5 overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="h-full rounded-sm relative"
                    style={{
                      background: `linear-gradient(90deg, ${BLUE}, ${CYAN})`,
                      boxShadow: isBoosted ? `0 0 18px ${CYAN}` : `0 0 8px ${CYAN}88`,
                    }}
                  />
                  {/* Segment tick marks */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-40"
                    style={{
                      backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 14px, #050a14 14px, #050a14 17px)',
                    }}
                  />
                </div>

                {skill.description && (
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                    {skill.description}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* 4. TESTING TOOLS */}
      <motion.section
        id="tools"
        onViewportEnter={onEnter('tools')}
        viewport={{ amount: 0.2 }}
        className="relative z-10 py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Cpu className="text-cyan-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
            TESTING TOOLS DECK
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {toolsOrTech.map((tool, i) => {
            const selected = activeTool?.name === tool.name;
            return (
              <motion.button
                key={tool.name}
                type="button"
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                onClick={() => {
                  playSfx('select');
                  setActiveTool(selected ? null : tool);
                }}
                className="text-left p-4 rounded-lg border transition-all cursor-pointer"
                style={{
                  backgroundColor: selected ? 'rgba(0,240,255,0.14)' : 'rgba(8,19,38,0.82)',
                  borderColor: selected ? CYAN : 'rgba(0,240,255,0.24)',
                  boxShadow: selected ? '0 0 22px rgba(0,240,255,0.28)' : 'none',
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                    {tool.badge ?? tool.category}
                  </span>
                  <span className="text-xs font-mono text-blue-300">{tool.proficiency}%</span>
                </div>
                <h3 className="text-base font-bold text-white mb-1" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {tool.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{tool.description}</p>
              </motion.button>
            );
          })}
        </div>
      </motion.section>

      {/* 5. PROJECTS — COMPLETED TESTING MISSIONS */}
      <motion.section
        id="projects"
        onViewportEnter={onEnter('projects')}
        viewport={{ amount: 0.2 }}
        className="relative z-10 py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Target className="text-cyan-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
            COMPLETED TESTING MISSIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => {
            const verified = verifiedMissions.includes(project.id);
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-lg border border-cyan-400/30 bg-[#081326]/90 backdrop-blur-md flex flex-col justify-between hover:border-cyan-300 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-400/30">
                      MISSION 0{project.missionLevel ?? idx + 1}
                    </span>
                    <span
                      className="text-[10px] font-mono flex items-center gap-1"
                      style={{ color: verified ? '#39ff14' : CYAN }}
                    >
                      <CheckCircle2 size={12} /> {verified ? 'VERIFIED' : 'COMPLETED'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'var(--font-orbitron)' }}>
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded border border-cyan-400/25 bg-cyan-950/40 text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-3 border-t border-cyan-400/15">
                  <button
                    onClick={() => {
                      playSfx('select');
                      setSelectedMission(project);
                    }}
                    className="flex-1 py-2 px-3 text-xs font-mono uppercase rounded border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/15 transition-colors cursor-pointer"
                  >
                    MISSION BRIEF
                  </button>
                  <button
                    onClick={() => handleVerifyMission(project.id)}
                    className="py-2 px-3 text-xs font-mono uppercase rounded bg-cyan-400/20 border border-cyan-400 text-cyan-200 hover:bg-cyan-400 hover:text-slate-950 transition-colors cursor-pointer flex items-center gap-1"
                    title="Run Verification Pulse"
                  >
                    <Crosshair size={13} /> {verified ? 'OK' : 'SCAN'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mission Debrief Modal */}
        <AnimatePresence>
          {selectedMission && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMission(null)}
              className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-xl w-full rounded-xl border-2 border-cyan-400/60 bg-[#071222] p-6 sm:p-8 relative shadow-[0_0_50px_rgba(0,240,255,0.3)]"
              >
                <button
                  onClick={() => setSelectedMission(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                  MISSION 0{selectedMission.missionLevel ?? 1} // DEBRIEF
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 mb-3" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {selectedMission.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">{selectedMission.description}</p>

                <h4 className="text-xs font-mono uppercase text-cyan-300 mb-2">QA Scope &amp; Deliverables</h4>
                <ul className="space-y-2 mb-5">
                  {selectedMission.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-200">
                      <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-5">
                  {selectedMission.technologies.map((t) => (
                    <span key={t} className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/15 border border-cyan-400/35 text-cyan-200">
                      {t}
                    </span>
                  ))}
                </div>

                {selectedMission.roleImpact && (
                  <div className="p-3 rounded border border-blue-400/30 bg-blue-950/30 text-xs font-mono text-blue-200">
                    OUTCOME: {selectedMission.roleImpact}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* 6. EXPERIENCE */}
      <motion.section
        id="experience"
        onViewportEnter={onEnter('experience')}
        viewport={{ amount: 0.2 }}
        className="relative z-10 py-20 px-4 sm:px-8 md:pl-20 max-w-5xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Briefcase className="text-cyan-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
            SERVICE RECORD // EXPERIENCE
          </h2>
        </div>

        <div className="space-y-6 border-l-2 border-cyan-400/40 pl-6 ml-2">
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-6 rounded-lg border border-cyan-400/25 bg-[#081326]/85 backdrop-blur-md"
            >
              <div className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#00f0ff]" />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {exp.role}
                </h3>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                  {exp.period}
                </span>
              </div>
              <p className="text-sm font-mono text-blue-300 mb-3">{exp.company}</p>
              <p className="text-sm text-slate-300 mb-3">{exp.description}</p>
              <ul className="space-y-1.5">
                {exp.achievements.map((a, ai) => (
                  <li key={ai} className="text-xs text-slate-300 flex items-start gap-2">
                    <span className="text-cyan-400">&gt;</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 7. EDUCATION & 8. CERTIFICATIONS */}
      <motion.section
        id="education"
        onViewportEnter={onEnter('education')}
        viewport={{ amount: 0.2 }}
        className="relative z-10 py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <GraduationCap className="text-cyan-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
            TRAINING &amp; EDUCATION
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="p-6 rounded-lg border border-cyan-400/30 bg-[#081326]/85 backdrop-blur-md"
            >
              <span className="text-xs font-mono text-blue-300">{edu.period}</span>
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
            <Award className="text-cyan-400" size={24} />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
              CLEARANCE BADGES // CERTIFICATIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-5 rounded-lg border border-cyan-400/30 bg-[#081326]/85 text-center glow-box-cyan"
              >
                <div className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center bg-cyan-400/15 border border-cyan-400/50">
                  <Award className="text-cyan-300" size={22} />
                </div>
                <h3 className="text-sm font-bold text-white" style={{ fontFamily: 'var(--font-orbitron)' }}>
                  {cert.name}
                </h3>
                <p className="text-xs font-mono text-blue-300 mt-1">{cert.issuer}</p>
                <p className="text-xs font-mono text-slate-400 mt-1">{cert.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 9. CONTACT */}
      <motion.section
        id="contact"
        onViewportEnter={onEnter('contact')}
        viewport={{ amount: 0.25 }}
        className="relative z-10 py-20 px-4 sm:px-8 md:pl-20 max-w-4xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-8">
          <Terminal className="text-cyan-400" size={24} />
          <h2 className="text-2xl sm:text-3xl font-bold tracking-wider" style={{ fontFamily: 'var(--font-orbitron)', color: CYAN }}>
            COMMS TERMINAL // CONTACT
          </h2>
        </div>

        <div className="p-6 sm:p-8 rounded-lg border border-cyan-400/35 bg-[#081326]/90 backdrop-blur-md glow-box-cyan">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="OPERATOR NAME"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                className="w-full px-4 py-3 rounded bg-slate-950/90 border border-cyan-400/30 text-sm font-mono text-white focus:outline-none focus:border-cyan-400"
              />
              <input
                type="email"
                required
                placeholder="RETURN FREQUENCY (EMAIL)"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                className="w-full px-4 py-3 rounded bg-slate-950/90 border border-cyan-400/30 text-sm font-mono text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="TRANSMIT QA INQUIRY OR BUG REPORT..."
              value={formState.message}
              onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
              className="w-full px-4 py-3 rounded bg-slate-950/90 border border-cyan-400/30 text-sm font-mono text-white focus:outline-none focus:border-cyan-400"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3 rounded bg-cyan-400 text-slate-950 font-bold text-xs tracking-widest uppercase hover:bg-cyan-300 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              style={{ fontFamily: 'var(--font-orbitron)' }}
            >
              <Send size={15} /> TRANSMIT PACKET
            </button>
          </form>

          {sentNotice && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 rounded border border-emerald-400/50 bg-emerald-950/40 text-xs font-mono text-emerald-300"
            >
              [200 OK] Encrypted packet transmitted to {contactEmail}. Ready for QA collaboration!
            </motion.div>
          )}

          <div className="mt-6 pt-6 border-t border-cyan-400/20 flex flex-wrap items-center justify-between gap-4">
            <a href={`mailto:${contactEmail}`} className="flex items-center gap-2 text-sm font-mono text-cyan-300 hover:underline">
              <Mail size={15} /> {contactEmail}
            </a>
            <div className="flex gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded border border-cyan-400/30 text-xs font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-400 flex items-center gap-1.5"
                >
                  {link.label} <ExternalLink size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <footer className="relative z-10 text-center py-8 border-t border-cyan-400/15 text-xs font-mono text-slate-500">
        CYBER TESTING WORLD // QUALITY GUARDIAN PROTOCOL &bull; {CURRENT_YEAR}
      </footer>
    </div>
  );
}
