import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileText, Cpu, Zap, Award, CheckCircle, ChevronRight, Activity, MessageSquare, Terminal } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-darker relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center relative z-10">
        <div className="text-2xl font-bold text-gradient neon-glow tracking-wider">
          ResumeX AI
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/login" className="text-slate-400 hover:text-white transition">Sign In</Link>
          <Link to="/signup" className="btn-primary py-2 px-5 text-sm">Get Started</Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center space-x-2 bg-slate-800/40 border border-glass-border px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">Next-Gen Resume Builder</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Craft the Future of Your Career with <span className="text-gradient neon-glow">ResumeX AI</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12">
            An advanced AI-powered resume engineer, grammar optimizer, and ATS analyzer with direct DevOps deployment integration.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/signup" className="btn-primary flex items-center gap-2 group w-full sm:w-auto text-center justify-center">
              Build Your Resume <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/login" className="btn-secondary w-full sm:w-auto text-center justify-center">
              Explore Demo
            </Link>
          </div>
        </motion.div>

        {/* Live Preview / Stats Panel */}
        <motion.div
          initial={{ opacity: 0, y: 65 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 w-full max-w-5xl glass-card p-6 md:p-8 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl pointer-events-none" />
          <div className="flex justify-between items-center border-b border-glass-border pb-4 mb-6">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs text-slate-500 font-mono pl-2">resumex_core_analytics.sh</span>
            </div>
            <span className="text-xs font-mono text-accent">STATUS: READY</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-slate-900/60 p-5 border border-glass-border rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-slate-500 font-mono">ATS OPTIMIZER v2.1</span>
                <Activity size={16} className="text-primary" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">98%</div>
              <div className="text-xs text-slate-400">Average resume ATS pass rate</div>
            </div>

            <div className="bg-slate-900/60 p-5 border border-glass-border rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-slate-500 font-mono">AI ASSISTANT</span>
                <MessageSquare size={16} className="text-secondary" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">20x</div>
              <div className="text-xs text-slate-400">Faster completion times</div>
            </div>

            <div className="bg-slate-900/60 p-5 border border-glass-border rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-slate-500 font-mono">CONTAINERIZED EXPORT</span>
                <Terminal size={16} className="text-accent" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">Instant</div>
              <div className="text-xs text-slate-400">Docker & Kubernetes configs generated</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Showcase */}
      <section className="py-24 border-t border-glass-border bg-slate-950/40 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Features Designed for the Next Decade</h2>
            <p className="text-slate-400">Everything you need to bypass applicant tracking systems and secure interviews at top tier technology startups and corporations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glass-card p-6 hover:border-primary/50 transition duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Resume Builder</h3>
              <p className="text-slate-400 text-sm">Drag-and-drop builder with responsive real-time professional resume templates.</p>
            </div>

            <div className="glass-card p-6 hover:border-secondary/50 transition duration-300">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-6">
                <Cpu size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">ATS Score Analysis</h3>
              <p className="text-slate-400 text-sm">Instant visual feedback on key metric gaps, formatting errors, and structural optimizations.</p>
            </div>

            <div className="glass-card p-6 hover:border-accent/50 transition duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6">
                <MessageSquare size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">AI Career Chatbot</h3>
              <p className="text-slate-400 text-sm">An interactive career assistant trained to provide real-time job readiness feedback.</p>
            </div>

            <div className="glass-card p-6 hover:border-primary/50 transition duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <Terminal size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">DevOps Ready</h3>
              <p className="text-slate-400 text-sm">Export configurations instantly for Docker, Kubernetes, and Jenkins Pipelines.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-glass-border relative z-10 text-center text-sm text-slate-500">
        <p>© 2026 ResumeX AI. Futuristic Career Engineering. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
