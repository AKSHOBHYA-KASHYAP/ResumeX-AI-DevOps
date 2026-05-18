import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Bell, Shield, Sliders, ToggleLeft, ToggleRight } from 'lucide-react';

const SettingsPage = () => {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [autoOptimize, setAutoOptimize] = useState(false);
  const [darkGlow, setDarkGlow] = useState(true);

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Console Configuration</h1>
        <p className="text-slate-400">Optimize UI glow rendering, default builders, and developer identity credentials.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Navigation panel */}
        <div className="glass-card p-6 h-fit space-y-4">
          <h3 className="text-lg font-semibold text-white mb-4">Preference Sub-nodes</h3>
          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-2.5 bg-primary/10 border border-primary/20 text-primary rounded-xl text-sm font-medium">
              <User size={18} /> Account Identity
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-400 hover:text-white rounded-xl text-sm font-medium transition">
              <Bell size={18} /> Notifications
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-400 hover:text-white rounded-xl text-sm font-medium transition">
              <Shield size={18} /> API & Cluster Keys
            </button>
          </div>
        </div>

        {/* Configuration settings form */}
        <div className="lg:col-span-2 glass-card p-6 space-y-6">
          <h3 className="text-lg font-semibold text-white border-b border-glass-border pb-3 flex items-center gap-2">
            <Settings size={18} className="text-primary" /> System Controls
          </h3>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-semibold text-white">Ambient Glow Animation</h4>
                <p className="text-xs text-slate-500">Enable neon gradient blur background glow grids.</p>
              </div>
              <button onClick={() => setDarkGlow(!darkGlow)} className="text-primary hover:scale-105 transition">
                {darkGlow ? <ToggleRight size={36} /> : <ToggleLeft size={36} className="text-slate-600" />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-semibold text-white">Daily ATS Auditing</h4>
                <p className="text-xs text-slate-500">Automatically recheck key alignment indices daily.</p>
              </div>
              <button onClick={() => setAutoOptimize(!autoOptimize)} className="text-primary hover:scale-105 transition">
                {autoOptimize ? <ToggleRight size={36} /> : <ToggleLeft size={36} className="text-slate-600" />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-semibold text-white">Email Alert Triggers</h4>
                <p className="text-xs text-slate-500">Send logs when critical ATS warnings are registered.</p>
              </div>
              <button onClick={() => setEmailNotifs(!emailNotifs)} className="text-primary hover:scale-105 transition">
                {emailNotifs ? <ToggleRight size={36} /> : <ToggleLeft size={36} className="text-slate-600" />}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SettingsPage;
