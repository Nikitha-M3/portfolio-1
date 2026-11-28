import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Castle,
  Crown,
  Scroll,
  Sword,
  Trophy,
  BookOpen,
  Award,
  Send,
  Mail,
  ExternalLink,
  Code2,
  Star,
  Coins,
  Lock,
  Unlock,
  X,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  MapPin,
  Box,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react';
import { useGame } from '../../hooks/useGame';
import { WebGLCanvas } from '../../components/common/WebGLCanvas';
import { CodeKingdomScene } from './CodeKingdomScene';
import type { Project } from '../../types';

const GOLD = '#ffd700';
const ORANGE = '#ff6b35';
const CREAM = '#fff8e7';
const CURRENT_YEAR = new Date().getFullYear();

function KingdomFallbackBg() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: 'linear-gradient(180deg, #2b090d 0%, #5c1218 55%, #1a0707 100%)',
      }}
    />
  );
}

export function CodeKingdomWorld() {
  const { worldData, character, setCurrentSection, unlockAchievement, addXp, playSfx } = useGame();
  const [coins, setCoins] = useState(12);
  const [unlockedSkills, setUnlockedSkills] = useState<string[]>(['Laravel', 'PHP', 'MySQL']);
  const [selectedKingdom, setSelectedKingdom] = useState<Project | null>(null);
  const [screenshotIdx, setScreenshotIdx] = useState(0);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);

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

  const handleCollectCoin = () => {
    playSfx('coin');
    setCoins((c) => c + 1);
    addXp(15);
  };

  const toggleUnlockSkill = (name: string) => {
    if (unlockedSkills.includes(name)) {
      playSfx('coin');
      setCoins((c) => c + 1);
      return;
    }
    playSfx('unlock');
    setUnlockedSkills((prev) => [...prev, name]);
    setCoins((c) => c + 5);
    addXp(30);
    unlockAchievement('kingdom-builder');
  };

  const openKingdomDetails = (proj: Project) => {
    playSfx('select');
    setScreenshotIdx(0);
    setDemoNotice(null);
    setSelectedKingdom(proj);
    unlockAchievement('kingdom-builder');
  };

  const handleExternalAction = (url: string | undefined, label: string) => {
    playSfx('select');
    if (!url || url === '#') {
      setDemoNotice(`${label} URL is currently set to placeholder "#" in src/data/laravelDeveloper.ts.`);
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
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
    <div className="min-h-screen bg-[#1a0707] text-[#fff8e7] relative overflow-x-hidden">
      {/* 1. HERO — CODE KINGDOM CASTLE STAGE */}
      <motion.section
        id="hero"
        onViewportEnter={onEnter('hero')}
        className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <WebGLCanvas camera={{ position: [0, 2.4, 9.6], fov: 48 }} fallback={<KingdomFallbackBg />}>
            <CodeKingdomScene characterImage={character.image} onCollectCoin={handleCollectCoin} />
          </WebGLCanvas>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 pointer-events-auto rounded-2xl p-6 sm:p-8 border-4 shadow-[0_10px_0_#000]"
            style={{
              backgroundColor: 'rgba(38, 10, 12, 0.86)',
              borderColor: GOLD,
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span
                className="px-3 py-1 rounded text-[10px] tracking-widest uppercase border-2"
                style={{ fontFamily: 'var(--font-retro)', borderColor: ORANGE, color: GOLD, backgroundColor: '#4b1116' }}
              >
                WORLD 2-1 // {character.worldName}
              </span>
              <button
                onClick={handleCollectCoin}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/60 text-amber-300 text-xs font-bold cursor-pointer hover:scale-105 transition-transform"
              >
                <Coins size={14} className="text-yellow-400" />
                <span style={{ fontFamily: 'var(--font-retro)', fontSize: '10px' }}>x {coins}</span>
              </button>
            </div>

            <h1
              className="text-2xl sm:text-4xl font-bold leading-snug mb-3 glow-orange"
              style={{ fontFamily: 'var(--font-retro)', color: GOLD }}
            >
              {character.name}
            </h1>
            <p className="text-sm sm:text-base font-bold text-orange-300 mb-3">
              {character.title} &mdash; {worldData.heroTagline}
            </p>
            <p className="text-sm sm:text-base text-amber-50/85 leading-relaxed mb-6">
              {worldData.heroDescription}
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  playSfx('select');
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider border-2 shadow-[0_4px_0_#000] active:translate-y-0.5 transition-all cursor-pointer"
                style={{
                  fontFamily: 'var(--font-retro)',
                  backgroundColor: ORANGE,
                  borderColor: GOLD,
                  color: CREAM,
                }}
              >
                EXPLORE KINGDOMS
              </button>
              <button
                onClick={() => {
                  playSfx('coin');
                  document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider border-2 border-amber-400/60 text-amber-300 hover:bg-amber-400/15 transition-colors cursor-pointer"
                style={{ fontFamily: 'var(--font-retro)' }}
              >
                ABILITIES
              </button>
            </div>
            <p className="text-xs text-amber-200/70 mt-4">
              TIP: Click the 3D golden coins or &ldquo;?&rdquo; blocks in the castle sky to collect coins!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-5 hidden sm:flex justify-center pointer-events-auto"
          >
            <div className="p-6 rounded-2xl border-4 border-amber-400 bg-[#2d0c0e]/85 text-center w-64 shadow-[0_10px_0_#000]">
              <img
                src={character.image}
                alt={character.name}
                className="h-44 mx-auto object-contain drop-shadow-[0_10px_18px_rgba(255,107,53,0.45)] animate-float"
              />
              <div className="mt-3 pt-3 border-t border-amber-400/30">
                <p className="text-[10px] text-amber-300" style={{ fontFamily: 'var(--font-retro)' }}>
                  LARAVEL KNIGHT
                </p>
                <p className="text-xs text-amber-100/70 mt-1">{character.subtitle}</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-amber-300 animate-bounce">
          <span className="text-[10px]" style={{ fontFamily: 'var(--font-retro)' }}>
            SCROLL DOWN
          </span>
          <ChevronDown size={18} />
        </div>
      </motion.section>

      {/* 2. ABOUT ME — ROYAL PARCHMENT SCROLL */}
      <motion.section
        id="about"
        onViewportEnter={onEnter('about')}
        viewport={{ amount: 0.25 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-5xl mx-auto"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-2">
            <Scroll className="text-yellow-400" size={24} />
            <h2 className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
              THE ARCHITECT&apos;S SCROLL
            </h2>
          </div>
        </div>

        <div className="relative rounded-xl border-4 border-[#6c3b1a] bg-gradient-to-br from-[#f7e7c4] to-[#e9cf9c] text-[#42200c] p-6 sm:p-10 shadow-[0_12px_35px_rgba(0,0,0,0.65)]">
          <div
            className="inline-block px-4 py-1.5 rounded border-2 border-yellow-400 bg-[#8b1a1a] text-yellow-300 text-[10px] mb-5"
            style={{ fontFamily: 'var(--font-retro)' }}
          >
            ABOUT ME // ROYAL CHRONICLE
          </div>
          <p className="text-base sm:text-lg leading-relaxed font-medium mb-6">{worldData.aboutText}</p>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#6c3b1a]/30 text-sm font-semibold text-[#7c1d26]">
            <span className="flex items-center gap-2">
              <MapPin size={16} /> {worldData.location}
            </span>
            <span className="flex items-center gap-2">
              <Crown size={16} /> {skills.length} Abilities Mastered
            </span>
          </div>
        </div>
      </motion.section>

      {/* 3. DEVELOPMENT SKILLS — UNLOCKABLE ABILITIES */}
      <motion.section
        id="skills"
        onViewportEnter={onEnter('skills')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-2">
            <Sword className="text-yellow-400" size={24} />
            <h2 className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
              UNLOCKABLE ABILITIES
            </h2>
          </div>
          <p className="text-sm text-amber-200/75">
            Click any ability block to unlock or charge it for bonus Kingdom Coins!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, idx) => {
            const unlocked = unlockedSkills.includes(skill.name);
            const stars = Math.max(1, Math.round(skill.level / 20));
            return (
              <motion.button
                key={skill.name}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                onClick={() => toggleUnlockSkill(skill.name)}
                className="text-left p-5 rounded-xl border-2 transition-all cursor-pointer shadow-[0_6px_0_#000]"
                style={{
                  background: unlocked
                    ? 'linear-gradient(145deg, #3a1214, #1f080a)'
                    : 'linear-gradient(145deg, #240b0c, #150506)',
                  borderColor: unlocked ? GOLD : 'rgba(255, 107, 53, 0.35)',
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-xs font-bold"
                    style={{ fontFamily: 'var(--font-retro)', color: unlocked ? GOLD : ORANGE }}
                  >
                    {skill.name}
                  </span>
                  {unlocked ? (
                    <Unlock size={18} className="text-yellow-400" />
                  ) : (
                    <Lock size={18} className="text-orange-400/60" />
                  )}
                </div>

                <div className="flex items-center justify-between text-xs mb-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star
                        key={si}
                        size={14}
                        fill={si < stars ? GOLD : 'transparent'}
                        color={si < stars ? GOLD : '#5a2d2d'}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-amber-200">{skill.level}% XP</span>
                </div>

                {/* Normalized 0-100% XP Bar */}
                <div className="h-3 rounded-full bg-[#311011] border border-amber-400/30 overflow-hidden mb-3">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${ORANGE}, ${GOLD})` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-amber-100/75">{skill.description ?? skill.category}</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.section>

      {/* 4. TECHNOLOGIES — POWER-UP INVENTORY */}
      <motion.section
        id="technologies"
        onViewportEnter={onEnter('technologies')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-2">
            <Box className="text-yellow-400" size={24} />
            <h2 className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
              ROYAL ARSENAL // TECHNOLOGIES
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {toolsOrTech.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ scale: 1.04 }}
              className="p-4 rounded-xl border-2 border-amber-400/40 bg-gradient-to-b from-[#451215] to-[#22090b] text-center shadow-[0_5px_0_#000]"
            >
              <div className="w-11 h-11 rounded-lg mx-auto mb-3 bg-gradient-to-br from-orange-500 to-yellow-400 flex items-center justify-center text-[#1a0707] font-black shadow-lg">
                ?
              </div>
              <h3 className="text-xs font-bold mb-1" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
                {tech.name}
              </h3>
              <p className="text-[11px] text-orange-300 font-semibold mb-1">{tech.category}</p>
              <p className="text-xs text-amber-100/70 leading-snug">{tech.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 5. PROJECTS — INTERACTIVE GAME KINGDOMS / LEVELS */}
      <motion.section
        id="projects"
        onViewportEnter={onEnter('projects')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-2">
            <Castle className="text-yellow-400" size={24} />
            <h2 className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
              GAME KINGDOMS // PROJECTS
            </h2>
          </div>
          <p className="text-sm text-amber-200/75">
            Select a Kingdom stage to inspect architecture, screenshots, live demo, and repository details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              onClick={() => openKingdomDetails(proj)}
              className="rounded-2xl border-2 border-amber-400/50 bg-gradient-to-br from-[#3c1012] to-[#1a0707] p-6 cursor-pointer shadow-[0_8px_0_#000] flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="px-3 py-1 rounded text-[10px] bg-orange-500 text-white"
                    style={{ fontFamily: 'var(--font-retro)' }}
                  >
                    WORLD 2-{proj.missionLevel ?? idx + 1}
                  </span>
                  <Crown size={18} className="text-yellow-400 group-hover:rotate-12 transition-transform" />
                </div>

                {/* Mini Kingdom Preview Banner */}
                <div className="h-28 rounded-xl mb-4 border border-amber-400/30 bg-[#1a0707] flex flex-col items-center justify-center p-3 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-gradient-to-tr from-orange-500 via-red-700 to-yellow-400" />
                  <Castle size={32} className="text-amber-300 relative z-10 mb-1" />
                  <span className="text-[10px] text-amber-200/80 font-mono relative z-10">
                    {proj.screenshots?.length ?? 2} SCREENS AVAILABLE
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold mb-2" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
                  {proj.title}
                </h3>
                <p className="text-sm text-amber-100/80 leading-relaxed mb-4">{proj.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2.5 py-0.5 rounded bg-[#6b151a] border border-amber-400/35 text-amber-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="flex items-center gap-1.5 text-xs pt-3 border-t border-amber-400/20 text-orange-300 group-hover:text-yellow-300"
                style={{ fontFamily: 'var(--font-retro)', fontSize: '10px' }}
              >
                <span>ENTER KINGDOM</span>
                <ChevronRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Kingdom Details Screen Modal */}
        <AnimatePresence>
          {selectedKingdom && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedKingdom(null)}
              className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-2xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border-4 border-yellow-400 bg-gradient-to-b from-[#340d10] to-[#1a0707] p-6 sm:p-8 relative shadow-[0_14px_50px_rgba(0,0,0,0.9)]"
              >
                <button
                  onClick={() => setSelectedKingdom(null)}
                  className="absolute top-4 right-4 text-amber-200 hover:text-white cursor-pointer"
                  aria-label="Close Kingdom Details"
                >
                  <X size={22} />
                </button>

                <span
                  className="inline-block px-3 py-1 rounded bg-orange-500 text-white text-[10px] mb-2"
                  style={{ fontFamily: 'var(--font-retro)' }}
                >
                  KINGDOM STAGE 2-{selectedKingdom.missionLevel ?? 1}
                </span>
                <h3
                  className="text-lg sm:text-xl font-bold mb-3"
                  style={{ fontFamily: 'var(--font-retro)', color: GOLD }}
                >
                  {selectedKingdom.title}
                </h3>

                {/* Interactive Screenshots Viewer */}
                {selectedKingdom.screenshots && selectedKingdom.screenshots.length > 0 && (
                  <div className="mb-5 rounded-xl border-2 border-amber-400/40 bg-[#120405] p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono text-amber-300 flex items-center gap-1.5">
                        <ImageIcon size={14} /> SCREENSHOT {screenshotIdx + 1} / {selectedKingdom.screenshots.length}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() =>
                            setScreenshotIdx((i) =>
                              i === 0 ? selectedKingdom.screenshots!.length - 1 : i - 1
                            )
                          }
                          className="p-1.5 rounded border border-amber-400/40 hover:bg-amber-400/20 cursor-pointer"
                          aria-label="Previous screenshot"
                        >
                          <ChevronLeft size={14} />
                        </button>
                        <button
                          onClick={() =>
                            setScreenshotIdx((i) =>
                              (i + 1) % selectedKingdom.screenshots!.length
                            )
                          }
                          className="p-1.5 rounded border border-amber-400/40 hover:bg-amber-400/20 cursor-pointer"
                          aria-label="Next screenshot"
                        >
                          <ChevronRight size={14} />
                        </button>
                      </div>
                    </div>

                    {(() => {
                      const shot = selectedKingdom.screenshots[screenshotIdx];
                      return (
                        <div
                          className="rounded-lg p-4 border border-white/10"
                          style={{
                            background: `linear-gradient(135deg, ${shot.themeColor}33, #1a0707)`,
                          }}
                        >
                          <div className="flex items-center gap-1.5 mb-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                            <span className="ml-2 text-xs font-mono text-amber-200">{shot.title}</span>
                          </div>
                          <p className="text-xs text-amber-50/85 mb-3">{shot.caption}</p>
                          <div className="flex flex-wrap gap-2">
                            {shot.highlights.map((h) => (
                              <span
                                key={h}
                                className="text-[11px] font-mono px-2.5 py-1 rounded border"
                                style={{ borderColor: `${shot.accentColor}66`, color: shot.accentColor }}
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

                <h4 className="text-xs font-bold uppercase text-orange-300 mb-1" style={{ fontFamily: 'var(--font-retro)' }}>
                  DESCRIPTION
                </h4>
                <p className="text-sm text-amber-50/90 leading-relaxed mb-4">{selectedKingdom.description}</p>

                <h4 className="text-xs font-bold uppercase text-orange-300 mb-2" style={{ fontFamily: 'var(--font-retro)' }}>
                  KEY FEATURES
                </h4>
                <ul className="space-y-1.5 mb-4">
                  {selectedKingdom.features.map((f, i) => (
                    <li key={i} className="text-sm text-amber-100/85 flex items-start gap-2">
                      <Sparkles size={14} className="text-yellow-400 shrink-0 mt-1" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="text-xs font-bold uppercase text-orange-300 mb-2" style={{ fontFamily: 'var(--font-retro)' }}>
                  TECHNOLOGIES
                </h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedKingdom.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded bg-[#6b151a] border border-yellow-400/40 text-yellow-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {demoNotice && (
                  <div className="mb-4 p-3 rounded border border-amber-400/50 bg-amber-950/50 text-xs text-amber-200 font-mono">
                    {demoNotice}
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => handleExternalAction(selectedKingdom.liveUrl, 'Live Demo')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase border-2 border-yellow-400 bg-orange-600 text-white hover:bg-orange-500 cursor-pointer"
                    style={{ fontFamily: 'var(--font-retro)', fontSize: '10px' }}
                  >
                    <ExternalLink size={14} /> LIVE DEMO
                  </button>
                  <button
                    onClick={() => handleExternalAction(selectedKingdom.githubUrl, 'GitHub Repository')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase border-2 border-amber-400/50 text-amber-200 hover:bg-amber-400/15 cursor-pointer"
                    style={{ fontFamily: 'var(--font-retro)', fontSize: '10px' }}
                  >
                    <Code2 size={14} /> GITHUB REPO
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* 6. EXPERIENCE — QUEST LOG */}
      <motion.section
        id="experience"
        onViewportEnter={onEnter('experience')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-5xl mx-auto"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3">
            <Scroll className="text-yellow-400" size={24} />
            <h2 className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
              ROYAL QUEST LOG // EXPERIENCE
            </h2>
          </div>
        </div>

        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-xl border-2 border-amber-400/40 bg-gradient-to-r from-[#380e11] to-[#1f080a] shadow-[0_6px_0_#000]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-sm sm:text-base font-bold" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
                  {exp.role}
                </h3>
                <span className="text-xs font-mono px-3 py-1 rounded bg-orange-500/20 border border-orange-400/40 text-orange-300">
                  {exp.period}
                </span>
              </div>
              <p className="text-sm font-bold text-orange-300 mb-2">{exp.company}</p>
              <p className="text-sm text-amber-100/85 mb-3">{exp.description}</p>
              <ul className="space-y-1">
                {exp.achievements.map((a, i) => (
                  <li key={i} className="text-xs text-amber-200/80 flex items-start gap-2">
                    <Crown size={12} className="text-yellow-400 shrink-0 mt-0.5" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* 7. EDUCATION & 8. CERTIFICATES */}
      <motion.section
        id="education"
        onViewportEnter={onEnter('education')}
        viewport={{ amount: 0.2 }}
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-6xl mx-auto"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3">
            <BookOpen className="text-yellow-400" size={24} />
            <h2 className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
              THE ROYAL ACADEMY // EDUCATION
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="p-6 rounded-xl border-2 border-amber-400/45 bg-gradient-to-br from-[#380e11] to-[#1a0707] shadow-[0_6px_0_#000]"
            >
              <Crown size={20} className="text-yellow-400 mb-2" />
              <h3 className="text-sm font-bold mb-1" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
                {edu.degree}
              </h3>
              <p className="text-sm text-orange-300 font-semibold">{edu.institution}</p>
              <p className="text-xs font-mono text-amber-200/70 mt-1">{edu.period}</p>
              {edu.description && <p className="text-sm text-amber-100/80 mt-3">{edu.description}</p>}
            </div>
          ))}
        </div>

        <div id="certifications">
          <motion.div onViewportEnter={onEnter('certifications')} viewport={{ amount: 0.3 }} />
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-3">
              <Trophy className="text-yellow-400" size={24} />
              <h2 className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
                CERTIFICATES &amp; MEDALS
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-xl border-2 border-yellow-400/45 bg-[#2d0c0e] text-center shadow-[0_6px_0_#000]"
              >
                <div className="w-14 h-14 rounded-full mx-auto mb-3 bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-[#1a0707]">
                  <Award size={26} />
                </div>
                <h3 className="text-xs font-bold mb-2 leading-snug" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
                  {cert.name}
                </h3>
                <p className="text-sm text-orange-300">{cert.issuer}</p>
                <p className="text-xs font-mono text-amber-200/60 mt-1">{cert.date}</p>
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
        className="py-20 px-4 sm:px-8 md:pl-20 max-w-4xl mx-auto"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3">
            <Mail className="text-yellow-400" size={24} />
            <h2 className="text-lg sm:text-2xl font-bold" style={{ fontFamily: 'var(--font-retro)', color: GOLD }}>
              CASTLE MESSENGER // CONTACT
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl border-2 border-amber-400/50 bg-[#2a0a0c] shadow-[0_10px_0_#000]">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg bg-[#160506] border-2 border-amber-400/30 text-sm text-amber-50 focus:outline-none focus:border-yellow-400"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg bg-[#160506] border-2 border-amber-400/30 text-sm text-amber-50 focus:outline-none focus:border-yellow-400"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="Write your Royal Quest or Laravel inquiry..."
              value={formState.message}
              onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
              className="w-full px-4 py-3 rounded-lg bg-[#160506] border-2 border-amber-400/30 text-sm text-amber-50 focus:outline-none focus:border-yellow-400"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-lg border-2 border-yellow-400 bg-gradient-to-r from-orange-600 to-[#8b1a1a] text-white text-xs font-bold uppercase flex items-center gap-2 hover:brightness-110 cursor-pointer"
              style={{ fontFamily: 'var(--font-retro)' }}
            >
              <Send size={14} /> DISPATCH MESSENGER
            </button>
          </form>

          {sentNotice && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 rounded border border-yellow-400/60 bg-amber-950/50 text-xs text-yellow-200"
            >
              Messenger dispatched to {contactEmail}! Thank you for visiting the Code Kingdom.
            </motion.div>
          )}

          <div className="mt-6 pt-6 border-t border-amber-400/20 flex flex-wrap items-center justify-between gap-4">
            <a href={`mailto:${contactEmail}`} className="flex items-center gap-2 text-sm text-orange-300 hover:underline">
              <Mail size={15} /> {contactEmail}
            </a>
            <div className="flex flex-wrap gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded border border-amber-400/35 text-xs text-amber-200 hover:bg-amber-400/15 flex items-center gap-1.5"
                >
                  {link.label} <ExternalLink size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <footer className="text-center py-8 border-t border-amber-400/20 text-xs text-amber-200/50">
        CODE KINGDOM // LARAVEL ARCHITECT REALM &bull; {CURRENT_YEAR}
      </footer>
    </div>
  );
}

export default CodeKingdomWorld;
