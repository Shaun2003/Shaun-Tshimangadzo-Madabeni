import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Send, 
  CheckCircle,
  MapPin,
  Clock,
  Loader2
} from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setFormState('sending');
    // Simulate API transmitting sequence
    setTimeout(() => {
      setFormState('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-12 border-t border-slate-900/60 scroll-mt-20">
      <div className="space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-blue-400 text-xs font-mono tracking-wider font-semibold uppercase">
            <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-pulse" />
            Connect Workstation
          </div>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">
            Get in Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct info channels (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800/60 space-y-6">
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg text-slate-100">Contact Information</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Feel free to reach out directly through any of my social channels or drop a call during business hours. I look forward to working with you!
                </p>
              </div>

              {/* Channels list */}
              <div className="space-y-3.5">
                {/* Email */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-4 p-3.5 bg-slate-900/30 hover:bg-slate-900/80 border border-slate-800/40 rounded-xl transition-all group"
                >
                  <div className="h-10 w-10 rounded-lg bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-400 group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">Email Me</span>
                    <span className="text-xs font-semibold text-slate-300 block group-hover:text-white transition-colors">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 p-3.5 bg-slate-900/30 hover:bg-slate-900/80 border border-slate-800/40 rounded-xl transition-all group"
                >
                  <div className="h-10 w-10 rounded-lg bg-green-500/10 border border-green-500/25 flex items-center justify-center text-green-400 group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">Call / WhatsApp</span>
                    <span className="text-xs font-semibold text-slate-300 block group-hover:text-white transition-colors">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-3.5 bg-slate-900/30 hover:bg-slate-900/80 border border-slate-800/40 rounded-xl transition-all group"
                >
                  <div className="h-10 w-10 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">LinkedIn Connect</span>
                    <span className="text-xs font-semibold text-slate-300 block group-hover:text-white transition-colors">
                      Shaun Tshimangadzo Madabeni
                    </span>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-3.5 bg-slate-900/30 hover:bg-slate-900/80 border border-slate-800/40 rounded-xl transition-all group"
                >
                  <div className="h-10 w-10 rounded-lg bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-400 group-hover:scale-105 transition-transform">
                    <Github className="h-5 w-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block">GitHub Workstation</span>
                    <span className="text-xs font-semibold text-slate-300 block group-hover:text-white transition-colors">
                      Shaun2003
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Location indicator */}
            <div className="p-4 bg-slate-900/20 border border-slate-800/40 rounded-2xl flex items-center gap-3">
              <MapPin className="h-5 w-5 text-blue-400 shrink-0" />
              <div className="text-xs">
                <span className="text-slate-400">Based in </span>
                <strong className="text-slate-200">Cosmo City, Johannesburg, SA</strong>
                <span className="text-slate-500 font-mono block text-[10px] mt-0.5">GMT +2 (SAST)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800/60 shadow-xl min-h-[400px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center space-y-4 py-8 flex flex-col items-center"
                  >
                    <div className="h-14 w-14 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center text-green-400 mb-2">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-white tracking-tight">Message Transmitted!</h3>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
                      Thank you for reaching out. Your transmission has completed successfully. Shaun will receive your signal and respond shortly.
                    </p>
                    <button
                      onClick={() => setFormState('idle')}
                      className="px-5 py-2.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold tracking-wide transition-all cursor-pointer mt-4"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-lg text-slate-100">Send Shaun a Message</h3>
                      <p className="text-xs text-slate-400">Have a proposal or question? Submit your details directly.</p>
                    </div>

                    <div className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Your Name</label>
                          <input
                            type="text"
                            required
                            disabled={formState === 'sending'}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-slate-900 text-slate-200 text-xs px-4 py-3 rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-hidden transition-all disabled:opacity-50"
                            placeholder=""
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Your Email</label>
                          <input
                            type="email"
                            required
                            disabled={formState === 'sending'}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-slate-900 text-slate-200 text-xs px-4 py-3 rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-hidden transition-all disabled:opacity-50"
                            placeholder=""
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Your Message</label>
                        <textarea
                          required
                          rows={4}
                          disabled={formState === 'sending'}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-slate-900 text-slate-200 text-xs px-4 py-3 rounded-xl border border-slate-800 focus:border-blue-500 focus:outline-hidden transition-all disabled:opacity-50 resize-none"
                          placeholder="Hey Shaun, I'm interested in working together..."
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={formState === 'sending'}
                      className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-lg shadow-blue-500/15 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer active:scale-98"
                    >
                      {formState === 'sending' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin text-white" />
                          Transmitting message...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
