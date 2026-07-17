import { SKILL_CATEGORIES } from '../data';
import { 
  Laptop, 
  Terminal, 
  Database, 
  Network,
  Cpu,
  Server,
  Cloud,
  CheckCircle2
} from 'lucide-react';

export default function SkillsSection() {
  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0: return <Laptop className="h-5 w-5 text-blue-400" />;
      case 1: return <Terminal className="h-5 w-5 text-indigo-400" />;
      case 2: return <Database className="h-5 w-5 text-emerald-400" />;
      case 3: return <Network className="h-5 w-5 text-violet-400" />;
      default: return <Cpu className="h-5 w-5 text-blue-400" />;
    }
  };

  return (
    <section id="skills" className="py-12 border-t border-slate-900/60 scroll-mt-20">
      <div className="space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-mono tracking-wider font-semibold uppercase">
            <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-pulse" />
            Core Competencies
          </div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            Technical Skill Inventory
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <div
              key={category.title}
              className="bg-slate-950 p-6 rounded-2xl border border-slate-800/60 shadow-lg space-y-4 hover:border-slate-800 transition-all"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-800/40">
                <div className="p-2 bg-slate-900 rounded-xl border border-slate-800/60">
                  {getCategoryIcon(catIdx)}
                </div>
                <h3 className="font-display font-bold text-base text-slate-100 tracking-tight">
                  {category.title}
                </h3>
              </div>

              {/* Skills Items Grid */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3 bg-slate-900/30 hover:bg-slate-900/60 rounded-xl border border-slate-800/30 flex items-center gap-2.5 transition-all group"
                  >
                    <CheckCircle2 className="h-4 w-4 text-blue-500 shrink-0 group-hover:scale-105 transition-transform" />
                    <span className="text-xs font-medium text-slate-300 group-hover:text-slate-100 transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
