import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Briefcase, 
  Code, 
  Trophy, 
  Mail, 
  Menu, 
  X, 
  Github, 
  Linkedin, 
  Phone,
  Terminal,
  Sun,
  Moon
} from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface SidebarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light') => void;
}

export default function Sidebar({ activeSection, theme, setTheme }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'experience', label: 'Experience', icon: Terminal },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  // Prevent background scroll when mobile navigation drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  // Close mobile sidebar when clicking a link
  const handleItemClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const PROFILE_PIC_URL = "https://shauns-portfolio.vercel.app/assets/my_profile_pic.jpeg";

  const ThemeToggle = () => (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/60 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-all cursor-pointer group"
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      id="theme-toggle-btn"
    >
      <div className="flex items-center gap-3">
        {theme === 'dark' ? (
          <>
            <Sun className="h-4.5 w-4.5 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
            <span>Light Mode</span>
          </>
        ) : (
          <>
            <Moon className="h-4.5 w-4.5 text-blue-400 group-hover:-rotate-12 transition-transform duration-300" />
            <span>Dark Mode</span>
          </>
        )}
      </div>
      <span className="text-[10px] text-slate-500 font-mono bg-slate-950/50 px-1.5 py-0.5 rounded-sm border border-slate-800/30">
        {theme === 'dark' ? 'OFF' : 'ON'}
      </span>
    </button>
  );

  return (
    <>
      {/* Mobile Header */}
      <header id="sidebar-mobile-header" className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-4 flex items-center justify-between z-40 select-none">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 shadow-md shrink-0">
            <img 
              src={PROFILE_PIC_URL} 
              alt="Shaun Logo" 
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-display font-bold text-sm tracking-wide text-slate-100">
            Shaun Tshimangadzo Madabeni
          </span>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-slate-400 hover:text-white transition-colors"
          aria-label="Toggle menu"
          id="sidebar-toggle-btn"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/75 backdrop-blur-xs z-30"
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed top-0 bottom-0 left-0 w-72 h-full max-h-screen bg-slate-950 border-r border-slate-800/80 z-40 p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 shadow-md shrink-0">
                    <img 
                      src={PROFILE_PIC_URL} 
                      alt="Shaun Logo" 
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="font-display font-bold text-slate-100 text-sm">Shaun Portfolio</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900 transition-all"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Avatar section */}
              <div className="flex flex-col items-center text-center mb-8 pb-6 border-b border-slate-800/60">
                <div className="h-20 w-20 rounded-full bg-slate-900 border-2 border-blue-500/50 overflow-hidden mb-3 relative flex items-center justify-center">
                  <img 
                    src={PROFILE_PIC_URL} 
                    alt={PERSONAL_INFO.fullName} 
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="font-display font-bold text-slate-100 text-base">{PERSONAL_INFO.fullName}</h3>
                <p className="text-xs text-blue-400 font-medium mt-1">{PERSONAL_INFO.title}</p>
              </div>

              {/* Nav Menu */}
              <nav className="space-y-1.5">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item.id)}
                      className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white font-semibold shadow-lg shadow-blue-500/15'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
                      }`}
                      id={`mob-nav-${item.id}`}
                    >
                      <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`} />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Theme Toggle & Social connections in Mobile drawer */}
            <div className="pt-6 border-t border-slate-800/60 mt-6 space-y-4">
              <ThemeToggle />
              <div className="flex justify-center gap-4">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 text-slate-400 hover:text-white hover:bg-slate-900 rounded-xl transition-all"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 text-slate-400 hover:text-blue-400 hover:bg-slate-900 rounded-xl transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-2.5 text-slate-400 hover:text-red-400 hover:bg-slate-900 rounded-xl transition-all"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar (Permanent left rail) */}
      <aside className="hidden lg:flex fixed top-0 bottom-0 left-0 w-64 bg-slate-950/80 backdrop-blur-lg border-r border-slate-800/60 flex-col justify-between p-6 z-20 select-none">
        <div>
          {/* Logo Brand */}
          <div className="flex items-center gap-3 mb-10 pl-2">
            <div className="h-9 w-9 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 shadow-md shrink-0">
              <img 
                src={PROFILE_PIC_URL} 
                alt="Shaun Logo" 
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-display font-bold text-slate-100 text-sm tracking-wide block">
                Shaun Tshimangadzo Madabeni
              </span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 block">
                Portfolio v2.0
              </span>
            </div>
          </div>

          {/* Profile Card */}
          <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800/30 mb-8 flex flex-col items-center text-center">
            <div className="relative group mb-3">
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 opacity-60 blur-xs transition-opacity group-hover:opacity-100" />
              <div className="relative h-16 w-16 rounded-full bg-slate-900 overflow-hidden flex items-center justify-center border-2 border-slate-950">
                <img 
                  src={PROFILE_PIC_URL} 
                  alt={PERSONAL_INFO.fullName} 
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <h3 className="font-display font-semibold text-slate-200 text-sm tracking-tight">Shaun Tshimangadzo Madabeni</h3>
            <span className="text-[10px] text-blue-400 font-medium tracking-wide bg-blue-950/40 px-2 py-0.5 rounded-full border border-blue-900/30 mt-1.5">
              Software Engineer
            </span>
          </div>

          {/* Nav Menu */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full group flex items-center gap-3.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-500/15'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60'
                  }`}
                  id={`desk-nav-${item.id}`}
                >
                  <Icon className={`h-4 w-4 shrink-0 transition-transform ${
                    isActive 
                      ? 'text-white' 
                      : 'text-slate-400 group-hover:text-slate-200 group-hover:scale-105'
                  }`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer info & Social Links */}
        <div className="space-y-4">
          <ThemeToggle />
          <div className="flex items-center justify-center gap-3 py-2 bg-slate-900/20 rounded-xl border border-slate-800/25">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 text-slate-400 hover:text-white hover:scale-105 transition-all"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <div className="h-3 w-px bg-slate-800" />
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 text-slate-400 hover:text-blue-400 hover:scale-105 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <div className="h-3 w-px bg-slate-800" />
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-1.5 text-slate-400 hover:text-red-400 hover:scale-105 transition-all"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <div className="h-3 w-px bg-slate-800" />
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="p-1.5 text-slate-400 hover:text-green-400 hover:scale-105 transition-all"
              aria-label="Phone"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
          <div className="text-center text-[10px] text-slate-500 font-mono tracking-tighter">
            Cosmo City, Johannesburg, SA
          </div>
        </div>
      </aside>
    </>
  );
}
