import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Award, CheckCircle, TrendingUp, Cpu, Plus, Sparkles, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

const scoreData = [
  { name: 'v1.0', score: 65 },
  { name: 'v1.1', score: 72 },
  { name: 'v1.2', score: 78 },
  { name: 'v1.3', score: 85 },
  { name: 'v2.0', score: 92 },
];

const skillData = [
  { subject: 'DevOps', A: 90, fullMark: 100 },
  { subject: 'Backend', A: 85, fullMark: 100 },
  { subject: 'Frontend', A: 70, fullMark: 100 },
  { subject: 'Cloud Architect', A: 80, fullMark: 100 },
  { subject: 'Security', A: 60, fullMark: 100 },
  { subject: 'Automation', A: 95, fullMark: 100 },
];

const DashboardPage = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Console Overview</h1>
          <p className="text-slate-400">Welcome back, developer. Your resume optimizer analytics are fully loaded.</p>
        </div>
        <Link to="/builder" className="btn-primary flex items-center gap-2 max-w-max">
          <Plus size={18} /> Deploy New Version
        </Link>
      </div>

      {/* Futuristic Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div whileHover={{ y: -5 }} className="glass-card p-6 border-l-4 border-primary">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs text-slate-500 font-mono">ATS STANDARDIZATION</span>
            <Award size={18} className="text-primary" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">92 / 100</div>
          <div className="text-xs text-green-400 flex items-center gap-1">
            <TrendingUp size={12} /> +7% Increase from last run
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="glass-card p-6 border-l-4 border-secondary">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs text-slate-500 font-mono">OPTIMIZATION SUGGESTIONS</span>
            <Sparkles size={18} className="text-secondary" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">4 Active</div>
          <div className="text-xs text-slate-400">Critical items pending review</div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="glass-card p-6 border-l-4 border-accent">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs text-slate-500 font-mono">DOCKER CONTAINERIZATIONS</span>
            <Terminal size={18} className="text-accent" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">Generated</div>
          <div className="text-xs text-accent">Kubernetes configs built</div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="glass-card p-6 border-l-4 border-green-500">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs text-slate-500 font-mono">JOB READINESS INDEX</span>
            <Cpu size={18} className="text-green-500" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">High Pass</div>
          <div className="text-xs text-green-400">Ready for Senior DevOps roles</div>
        </motion.div>
      </div>

      {/* Recharts Data Visualization Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* ATS score growth over iterations */}
        <div className="glass-card p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-6">ATS Index Performance Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scoreData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} />
                <Area type="monotone" dataKey="score" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#scoreColor)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill coverage chart */}
        <div className="glass-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Resume Keyword Matrix</h3>
            <p className="text-xs text-slate-500 mb-6">Distribution across primary cloud & pipeline fields</p>
          </div>
          <div className="h-[250px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" radius="70%" data={skillData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={11} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" fontSize={10} />
                <Radar name="Resume Performance" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
