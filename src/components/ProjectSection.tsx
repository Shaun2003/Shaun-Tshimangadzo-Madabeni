import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ExternalLink, 
  Github, 
  Sparkles, 
  CheckCircle2, 
  RefreshCw, 
  ArrowUpRight,
  Globe
} from 'lucide-react';
import { Project } from '../types';
import { PROJECTS, PERSONAL_INFO } from '../data';
import ScaledIframe from './ScaledIframe';

export default function ProjectSection() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ecommerce' | 'streaming' | 'social'>('all');
  const [reloadKeys, setReloadKeys] = useState<Record<string, number>>({});

  // Categories helper
  const filteredProjects = PROJECTS.filter((p) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'ecommerce') return p.category === 'ecommerce';
    if (activeCategory === 'streaming') return p.category === 'web' || p.tags.includes('YouTube API');
    if (activeCategory === 'social') return p.category === 'social' || p.category === 'mobile';
    return true;
  });

  // Unique styling helper for specific technology badges
  const getBadgeStyle = (tech: string) => {
    const t = tech.toLowerCase();
    if (t.includes('react')) return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    if (t.includes('typescript')) return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
    if (t.includes('supabase') || t.includes('postgres')) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (t.includes('webrtc') || t.includes('websocket')) return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    if (t.includes('node')) return 'bg-green-500/10 text-green-400 border-green-500/20';
    if (t.includes('expo') || t.includes('swiftui')) return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    return 'bg-slate-900 text-slate-400 border-slate-800';
  };

  const handleReloadProject = (id: string) => {
    setReloadKeys((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <section id="projects" className="py-12 border-t border-slate-900/60 scroll-mt-20">
      <div className="space-y-8">
        {/* Title and Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-mono tracking-wider font-semibold uppercase">
              <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-pulse" />
              Live Deployment Workstation
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Interactive Projects Workstation
            </h2>
          </div>
          
          {/* Category Filter Pills */}
          <div className="flex flex-nowrap overflow-x-auto scrollbar-none gap-1.5 bg-slate-100 dark:bg-slate-900/60 p-1.5 rounded-xl border border-slate-200/60 dark:border-slate-800/40 max-w-full overflow-y-hidden select-none">
            {(['all', 'ecommerce', 'streaming', 'social'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all uppercase tracking-wide cursor-pointer shrink-0 whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800/30'
                }`}
              >
                {cat === 'all' ? 'All Sites' : cat === 'ecommerce' ? 'E-Commerce' : cat === 'streaming' ? 'Streaming' : 'Social / App'}
              </button>
            ))}
          </div>
        </div>

        {/* Informational Hint Banner */}
        <div className="p-3 bg-indigo-500/5 rounded-xl border border-indigo-500/15 text-slate-300 text-xs flex items-start gap-2.5 max-w-2xl leading-relaxed">
          <span>
            <strong>Pro Tip:</strong> All project cards display real-time live previews of Shaun's deployed applications automatically! You can interact with the embedded sites directly, refresh individual frames using the controller below, or open them in a new tab.
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const reloadKey = reloadKeys[project.id] || 0;
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-slate-950 rounded-2xl border border-slate-800/60 shadow-xl overflow-hidden group flex flex-col justify-between"
                  id={`project-card-${project.id}`}
                >
                  <div>
                    {/* Media Container: Realtime running IFrame directly! */}
                    <div className="relative h-64 bg-slate-900/40 overflow-hidden border-b border-slate-800/60 flex flex-col">
                      {/* Browser Frame Header */}
                      <div className="h-8 bg-slate-900 px-3.5 flex items-center justify-between border-b border-slate-800/50 text-[10px] text-slate-400 font-mono shrink-0 select-none">
                        <div className="flex gap-1.5 items-center">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                        </div>
                        
                        {/* Interactive mini address label */}
                        <div className="bg-slate-950/70 border border-slate-800/40 px-2.5 py-0.5 rounded-md max-w-[180px] sm:max-w-[240px] truncate text-slate-500 text-[9px] flex items-center gap-1.5">
                          <img 
                            src="https://shauns-portfolio.vercel.app/assets/my_profile_pic.jpeg" 
                            alt="" 
                            className="h-2.5 w-2.5 rounded-full shrink-0 object-cover" 
                            referrerPolicy="no-referrer"
                          />
                          <span className="truncate">{project.url.replace('https://', '')}</span>
                        </div>

                        <span className="text-[9px] text-blue-400 font-semibold uppercase tracking-wider bg-slate-900/60 px-1.5 py-0.5 rounded border border-slate-800/30">
                          {project.category.toUpperCase()}
                        </span>
                      </div>
                      
                      {/* Live iframe widget with custom reloading key */}
                      <div className="w-full flex-1 min-h-[224px]">
                        <ScaledIframe
                          src={project.url}
                          title={project.title}
                          mode={project.category === 'mobile' ? 'mobile' : 'desktop'}
                          reloadKey={reloadKey}
                        />
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-6 space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <h3 className="font-display font-bold text-lg text-slate-100 group-hover:text-blue-400 transition-colors">
                            {project.title}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed min-h-[36px]">
                          {project.description}
                        </p>
                      </div>

                      {/* Bullet Highlights */}
                      {project.features && (
                        <ul className="space-y-1.5 text-[11px] text-slate-300 font-sans">
                          {project.features.slice(0, 2).map((feat, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-blue-400 shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tech Stack Badge Highlights */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-mono border font-semibold ${getBadgeStyle(tag)}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="px-6 pb-6 pt-3.5 border-t border-slate-200/60 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950 flex items-center justify-between gap-4">
                    <button
                      onClick={() => handleReloadProject(project.id)}
                      className="text-xs font-bold py-2 px-3.5 rounded-lg border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-100 hover:text-slate-950 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                      title="Reload this preview"
                    >
                      <RefreshCw className="h-3 w-3 text-slate-500 dark:text-slate-300" />
                      Refresh Frame
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2 px-3.5 text-slate-700 dark:text-slate-100 hover:text-slate-950 dark:hover:text-white bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-lg border border-slate-200 dark:border-slate-800 transition-all flex items-center gap-1.5 text-xs font-bold"
                        title="Open external deployment"
                      >
                        <span className="text-[11px]">Open Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
                      </a>
                      <a
                        href={project.githubUrl || PERSONAL_INFO.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 text-slate-700 dark:text-slate-100 hover:text-slate-950 dark:hover:text-white bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-lg border border-slate-200 dark:border-slate-800 transition-all"
                        title="View GitHub repository"
                      >
                        <Github className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* View Github Actions */}
        <div className="flex flex-col items-center pt-4">
          <div className="bg-slate-900/20 rounded-2xl border border-slate-800/50 p-6 text-center max-w-xl space-y-4">
            <h3 className="font-display font-semibold text-slate-200 text-base">Want to inspect more code repositories?</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              I have over 15+ deployments and open-source contributions. Head over to my personal GitHub workstation to inspect system structures, network utility shell scripts, and mobile experiments.
            </p>
            <a
              href="https://github.com/Shaun2003/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white rounded-xl border border-slate-800 text-xs font-semibold tracking-wide transition-all"
            >
              <Github className="h-4 w-4" />
              View Shaun2003 on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
