import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Terminal, 
  BookOpen, 
  ExternalLink,
  ChevronRight,
  Shield,
  Activity,
  Briefcase,
  Cpu,
  Network
} from 'lucide-react';
import { EXPERIENCE, ACHIEVEMENTS } from '../data';

export default function ExperienceSection() {
  const [selectedExpId, setSelectedExpId] = useState<string | null>(EXPERIENCE[0].id);

  // Helper to choose corresponding icons for credential issuers
  const getAchievementIcon = (type: string) => {
    switch (type) {
      case 'csharp':
        return <Cpu className="h-5 w-5 text-blue-400" />;
      case 'php':
        return <BookOpen className="h-5 w-5 text-indigo-400" />;
      case 'cyber':
        return <Shield className="h-5 w-5 text-red-400" />;
      case 'network':
      case 'basics':
      case 'addressing':
      case 'devices':
      case 'support':
        return <Network className="h-5 w-5 text-emerald-400" />;
      default:
        return <Award className="h-5 w-5 text-amber-400" />;
    }
  };

  return (
    <div className="space-y-16">
      {/* Experience and Career History */}
      <section id="experience" className="py-12 border-t border-slate-900/60 scroll-mt-20">
        <div className="space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-mono tracking-wider font-semibold uppercase">
              <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-pulse" />
              Career Roadmap
            </div>
            <h2 className="text-3xl font-display font-bold text-white tracking-tight">
              Work History & Training
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Job Selector List (4 cols) */}
            <div className="lg:col-span-4 space-y-2.5">
              {EXPERIENCE.map((exp) => (
                <button
                  key={exp.id}
                  onClick={() => setSelectedExpId(exp.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                    selectedExpId === exp.id
                      ? 'bg-blue-600 border-blue-500 shadow-md shadow-blue-500/10'
                      : 'bg-slate-950 border-slate-900 hover:bg-slate-900/60 hover:border-slate-800'
                  }`}
                >
                  <span className={`text-[10px] font-mono font-bold tracking-wider uppercase ${
                    selectedExpId === exp.id ? 'text-blue-100' : 'text-blue-400'
                  }`}>
                    {exp.date}
                  </span>
                  <span className={`font-display font-bold text-sm leading-tight tracking-tight ${
                    selectedExpId === exp.id ? 'text-white' : 'text-slate-200'
                  }`}>
                    {exp.title.split('|')[0].trim()}
                  </span>
                  <span className={`text-xs ${
                    selectedExpId === exp.id ? 'text-blue-200' : 'text-slate-400'
                  }`}>
                    {exp.company}
                  </span>
                </button>
              ))}
            </div>

            {/* Right Column: Detailed Job Description Panel (8 cols) */}
            <div className="lg:col-span-8">
              <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800/60 min-h-[340px] flex flex-col justify-between">
                {(() => {
                  const activeExp = EXPERIENCE.find(e => e.id === selectedExpId) || EXPERIENCE[0];
                  return (
                    <div className="space-y-6">
                      {/* Job Header */}
                      <div className="space-y-1">
                        <span className="text-xs font-mono font-semibold text-blue-400 uppercase tracking-widest">{activeExp.date}</span>
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                          {activeExp.title}
                        </h3>
                        <p className="text-sm font-semibold text-slate-300 font-sans">{activeExp.company}</p>
                      </div>

                      {/* Job Paragraph */}
                      <p className="text-slate-400 text-sm leading-relaxed font-sans">
                        {activeExp.description}
                      </p>

                      {/* Tech Stack used */}
                      <div className="space-y-3 pt-2">
                        <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                          <Terminal className="h-3.5 w-3.5 text-blue-400" />
                          Featured Tech Stack
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {activeExp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 bg-slate-900 text-slate-300 rounded-lg border border-slate-800/60 text-xs font-mono font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements and Certifications */}
      <section id="achievements" className="py-12 border-t border-slate-900/60 scroll-mt-20">
        <div className="space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-mono tracking-wider font-semibold uppercase">
              <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-pulse" />
              Verified Credentials
            </div>
            <h2 className="text-3xl font-display font-bold text-white tracking-tight">
              Achievements & Certifications
            </h2>
          </div>

          {/* Credentials Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.id}
                className="bg-slate-950 p-5 rounded-xl border border-slate-900 hover:border-slate-800 transition-all hover:bg-slate-900/35 flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-3">
                  <div className="text-2xl h-10 w-10 rounded-lg bg-slate-900 border border-slate-800/80 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getAchievementIcon(ach.iconType)}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-xs text-slate-200 tracking-tight leading-tight group-hover:text-blue-400 transition-colors">
                      {ach.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-semibold font-sans">{ach.issuer}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] pt-1">
                  <span className="text-slate-500 font-mono font-bold">{ach.year}</span>
                  <a
                    href={ach.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                  >
                    Verify Link
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
