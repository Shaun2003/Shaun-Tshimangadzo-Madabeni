import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import BannerCard from './components/BannerCard';
import ProjectSection from './components/ProjectSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import { PERSONAL_INFO } from './data';
import { Mail, Phone, Github, Linkedin, ArrowUp } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return (saved as 'dark' | 'light') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      // 1. Detect active scrolling section for sidebar highlights
      const sections = ['home', 'projects', 'experience', 'skills', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 200; // Offset for header/padding

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      // 2. Detect scroll threshold for floating back-to-top button
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-black text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white transition-colors duration-300">
      {/* Background ambient stars/glow circles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/5 w-[500px] h-[500px] rounded-full bg-blue-900/5 blur-[120px] dark:opacity-100 opacity-20 transition-opacity" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-indigo-900/5 blur-[150px] dark:opacity-100 opacity-20 transition-opacity" />
      </div>

      {/* Responsive Left Sidebar */}
      <Sidebar activeSection={activeSection} theme={theme} setTheme={setTheme} />

      {/* Main Page Content Canvas */}
      <main className="flex-1 lg:pl-64 pt-16 lg:pt-0 relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 pb-16 space-y-16">
        
        {/* HOME SECTION wrapping BannerCard */}
        <section id="home" className="pt-8 sm:pt-12 lg:pt-16 pb-6 scroll-mt-20">
          <BannerCard onExploreProjects={() => scrollToSection('projects')} />
        </section>

        {/* REDESIGNED PROJECTS SECTION */}
        <ProjectSection />

        {/* WORK EXPERIENCE / TIMELINE */}
        <ExperienceSection />

        {/* TECHNICAL INVENTORY */}
        <SkillsSection />

        {/* CONTACT COMPONENT */}
        <ContactSection />

        {/* Footer */}
        <footer className="pt-12 pb-4 border-t border-slate-900/60 text-center space-y-6">
          <div className="flex justify-center gap-6">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 bg-slate-900 hover:bg-slate-850 hover:text-white border border-slate-800/60 rounded-xl transition-all"
              aria-label="GitHub Workstation"
            >
              <Github className="h-4.5 w-4.5 text-slate-400 hover:text-white" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 bg-slate-900 hover:bg-slate-850 hover:text-blue-400 border border-slate-800/60 rounded-xl transition-all"
              aria-label="LinkedIn Network"
            >
              <Linkedin className="h-4.5 w-4.5 text-slate-400 hover:text-blue-400" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2.5 bg-slate-900 hover:bg-slate-850 hover:text-red-400 border border-slate-800/60 rounded-xl transition-all"
              aria-label="Email Channel"
            >
              <Mail className="h-4.5 w-4.5 text-slate-400 hover:text-red-400" />
            </a>
            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
              className="p-2.5 bg-slate-900 hover:bg-slate-850 hover:text-green-400 border border-slate-800/60 rounded-xl transition-all"
              aria-label="Phone Line"
            >
              <Phone className="h-4.5 w-4.5 text-slate-400 hover:text-green-400" />
            </a>
          </div>

          <p className="text-slate-500 font-sans text-xs tracking-tight">
            &copy; {new Date().getFullYear()} Shaun Tshimangadzo Madabeni.
          </p>
        </footer>
      </main>

      {/* Floating Scroll to Top trigger */}
      <AnimatePresence>
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-500/25 border border-blue-500/30 z-30 transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
            title="Scroll to top"
            id="scroll-top-btn"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </button>
        )}
      </AnimatePresence>
    </div>
  );
}
