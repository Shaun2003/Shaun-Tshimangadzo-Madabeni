import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Laptop, 
  Smartphone, 
  RefreshCw, 
  ExternalLink, 
  Globe, 
  ChevronRight,
  Sparkles,
  Download,
  Flame,
  ArrowRight
} from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data';
import ScaledIframe from './ScaledIframe';

interface BannerCardProps {
  onExploreProjects: () => void;
}

export default function BannerCard({ onExploreProjects }: BannerCardProps) {
  // Let's filter the main 6 deployment sites for the live preview workstation
  const featuredPreviewSites = PROJECTS.slice(0, 6);
  
  const [selectedSite, setSelectedSite] = useState(featuredPreviewSites[0]);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [reloadKey, setReloadKey] = useState(0);

  const quotes = [
    { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
    { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
    { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
    { text: "Make it simple, but significant.", author: "Don Draper" },
    { text: "Consistency is what transforms average into excellence.", author: "Unknown" }
  ];

  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  const handleReload = () => {
    setReloadKey(prev => prev + 1);
  };

  const nameCharacters = Array.from(PERSONAL_INFO.fullName);

  const nameContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.1
      }
    }
  };

  const nameLetterVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 150
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Introduction Hero Area inside a nice modern IT blueprint style container */}
      <div className="relative rounded-3xl border border-slate-200/80 dark:border-slate-800/50 p-6 sm:p-8 lg:p-10 xl:p-12 overflow-hidden bg-white dark:bg-slate-950 shadow-xl dark:shadow-none transition-all duration-300">
        {/* Subtle high-tech network/grid background blueprint pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        
        {/* Diagonal architectural drafting line */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_49.5%,rgba(59,130,246,0.03)_50%,transparent_50.5%)] pointer-events-none" />

        {/* Abstract cyber radar rings and circular tech elements */}
        <div className="absolute right-0 top-0 w-96 h-96 rounded-full border border-blue-500/5 dark:border-blue-500/3 -mr-20 -mt-20 pointer-events-none flex items-center justify-center">
          <div className="w-80 h-80 rounded-full border border-indigo-500/5 dark:border-indigo-500/3 flex items-center justify-center">
            <div className="w-64 h-64 rounded-full border border-dashed border-blue-500/5 dark:border-blue-500/2" />
          </div>
        </div>

        {/* Cyber-blueprint corner crop marks/brackets */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-blue-500/30 dark:border-blue-500/40 pointer-events-none" />
        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-blue-500/30 dark:border-blue-500/40 pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-blue-500/30 dark:border-blue-500/40 pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-blue-500/30 dark:border-blue-500/40 pointer-events-none" />

        {/* Gentle background cyber-glow accent points */}
        <div className="absolute -top-1/4 -right-1/4 w-[350px] h-[350px] rounded-full bg-blue-500/10 dark:bg-blue-500/5 blur-[90px] pointer-events-none" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[350px] h-[350px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/5 blur-[90px] pointer-events-none" />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center relative z-10">
        {/* Hero Copy (7 cols on large screens) */}
        <div className="xl:col-span-5 space-y-6">
          <div className="inline-flex items-center px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wide font-display">
            Available for IT role & Freelance
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight leading-tight text-white select-none">
            HI THERE, I'M <br />
            <motion.span 
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-400 block mt-2 relative py-1"
              variants={nameContainerVariants}
              initial="hidden"
              animate="visible"
            >
              {nameCharacters.map((char, index) => (
                <motion.span
                  key={index}
                  variants={nameLetterVariants}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans max-w-xl">
            {PERSONAL_INFO.bioShort}
          </p>

          <p className="text-slate-400 text-sm leading-relaxed max-w-lg">
            I specialize in custom React applications, WebRTC low-latency communications, e-commerce storefronts, and server orchestration. I bridge development and network engineering.
          </p>

          {/* Quote Block */}
          <div 
            onClick={handleNextQuote}
            className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800/40 border-l-4 border-l-blue-500 font-sans italic text-xs text-slate-300 max-w-lg relative overflow-hidden group cursor-pointer hover:bg-slate-900/80 transition-colors select-none"
            title="Click to view next quote"
          >
            <span className="absolute -top-2 -left-1 text-4xl text-blue-500/10 font-serif select-none pointer-events-none group-hover:scale-110 transition-transform">“</span>
            <AnimatePresence mode="wait">
              <motion.div
                key={quoteIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 space-y-1"
              >
                <p className="leading-relaxed text-slate-300">
                  "{quotes[quoteIndex].text}"
                </p>
                <span className="block text-right text-[10px] text-slate-500 font-semibold mt-1.5 not-italic">— {quotes[quoteIndex].author}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onExploreProjects}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2 cursor-pointer active:scale-98"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="https://shauns-portfolio.vercel.app/Shaun_Madabeni_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-100 font-semibold text-sm rounded-xl border border-slate-800 transition-all flex items-center gap-2 cursor-pointer active:scale-98"
            >
              <Download className="h-4 w-4" />
              Download CV (PDF)
            </a>
          </div>

          {/* Mini Stats Grid */}
          <div className="grid grid-cols-2 gap-4 pt-6 max-w-md">
            <div className="p-4 bg-slate-900/45 rounded-2xl border border-slate-800/40">
              <span className="block text-2xl font-bold text-white font-display">{PERSONAL_INFO.yearsExperience}</span>
              <span className="text-xs text-slate-400">IT & Engineering Exp</span>
            </div>
            <div className="p-4 bg-slate-900/45 rounded-2xl border border-slate-800/40">
              <span className="block text-2xl font-bold text-white font-display">{PERSONAL_INFO.completedProjects}</span>
              <span className="text-xs text-slate-400">Successful Deployments</span>
            </div>
          </div>
        </div>

        {/* Real-time App Workstation (7 cols) */}
        <div className="xl:col-span-7">
          <div className="relative">
            {/* Ambient Background Glow behind device */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 via-indigo-500/5 to-purple-500/10 rounded-3xl blur-2xl opacity-70 animate-pulse-slow" />
            
            {/* The workstation card */}
            <div className="relative bg-slate-950 rounded-2xl border border-slate-800/80 shadow-2xl overflow-hidden">
              {/* Header: Select Active Site */}
              <div className="bg-slate-900/95 px-4 py-3.5 border-b border-slate-800/60 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 block" />
                  </div>
                  <div className="h-4 w-px bg-slate-800 mx-1" />
                  <span className="text-xs font-mono font-bold text-slate-400 flex items-center gap-1.5">
                    <Flame className="h-3.5 w-3.5 text-blue-400" />
                    App Workstation
                  </span>
                </div>

                {/* Dropdown selector for preview sites */}
                <select
                  value={selectedSite.id}
                  onChange={(e) => {
                    const found = featuredPreviewSites.find(p => p.id === e.target.value);
                    if (found) setSelectedSite(found);
                  }}
                  className="bg-slate-950 text-slate-200 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 outline-hidden focus:border-blue-500 transition-all"
                >
                  {featuredPreviewSites.map((site) => (
                    <option key={site.id} value={site.id}>
                      {site.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Browser Bar / Controller */}
              <div className="bg-slate-100/80 dark:bg-slate-900/50 px-4 py-2 border-b border-slate-200/60 dark:border-slate-800/40 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleReload}
                    className="p-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white rounded-lg hover:bg-slate-200/75 dark:hover:bg-slate-800 transition-all cursor-pointer"
                    title="Reload live preview"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setViewMode('desktop')}
                      className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                        viewMode === 'desktop' ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-bold shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/75 dark:hover:bg-slate-800'
                      }`}
                      title="Desktop preview layout"
                    >
                      <Laptop className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setViewMode('mobile')}
                      className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                        viewMode === 'mobile' ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-bold shadow-xs' : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/75 dark:hover:bg-slate-800'
                      }`}
                      title="Mobile preview layout"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Mock URL Bar */}
                <div className="flex-1 max-w-md bg-white dark:bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-200/60 dark:border-slate-800/60 flex items-center gap-2 justify-center text-[11px] text-slate-700 dark:text-slate-400 font-mono">
                  <img 
                    src="https://shauns-portfolio.vercel.app/assets/my_profile_pic.jpeg" 
                    alt="" 
                    className="h-3 w-3 rounded-full shrink-0 object-cover" 
                    referrerPolicy="no-referrer"
                  />
                  <span className="truncate max-w-xs">{selectedSite.url}</span>
                </div>

                <a
                  href={selectedSite.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/75 dark:hover:bg-slate-800 rounded-lg transition-all shrink-0 cursor-pointer flex items-center gap-1 text-xs"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Workstation Frame with Live Iframe */}
              <div className="bg-slate-950 flex justify-center items-center p-4 min-h-[380px] md:min-h-[460px] max-h-[500px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${selectedSite.id}-${viewMode}-${reloadKey}`}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className={`transition-all duration-300 relative border border-slate-800/80 bg-slate-900 rounded-lg shadow-lg overflow-hidden ${
                      viewMode === 'mobile' ? 'w-[280px] h-[400px] md:w-[320px] md:h-[420px]' : 'w-full h-[360px] md:h-[420px]'
                    }`}
                  >
                    {/* Device Header for Mobile mode */}
                    {viewMode === 'mobile' && (
                      <div className="absolute top-0 left-0 right-0 h-4 bg-slate-900/90 flex justify-center items-center z-10">
                        <span className="w-12 h-2.5 rounded-full bg-slate-950 block" />
                      </div>
                    )}
                    
                    {/* Real-time scaled preview fitting the container perfectly */}
                    <div className={`w-full h-full ${viewMode === 'mobile' ? 'pt-4' : ''}`}>
                      <ScaledIframe
                        src={selectedSite.url}
                        title={`Live preview of ${selectedSite.title}`}
                        mode={viewMode}
                        reloadKey={reloadKey}
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Status bar highlighting metadata */}
              <div className="bg-slate-900/80 border-t border-slate-800/60 px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <span className="font-semibold text-slate-200 font-display block">{selectedSite.title}</span>
                  <span className="text-[11px] text-slate-400 block line-clamp-1">{selectedSite.description}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 shrink-0">
                  {selectedSite.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-slate-950 text-slate-300 rounded-sm border border-slate-800 text-[10px] font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
     </div> {/* Closing the blueprint wrapper div */}
    </div>
  );
}
