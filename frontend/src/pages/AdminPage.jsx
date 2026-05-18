import { motion } from 'framer-motion';
import { Users, Activity, BarChart2, ShieldAlert, Cpu, Terminal } from 'lucide-react';

const mockLogs = [
  { time: '23:14:02', user: 'dev_user_01', action: 'API_KEY_ROTATED', status: 'SUCCESS' },
  { time: '23:12:45', user: 'akshoy_dev', action: 'K8S_DEPLOYMENT_REINITIALIZED', status: 'SUCCESS' },
  { time: '23:10:11', user: 'system_core', action: 'ATS_INDEX_CACHE_SYNCHRONIZED', status: 'SUCCESS' },
  { time: '22:58:30', user: 'guest_user_9', action: 'PDF_EXPORT_REQUEST', status: 'WARN_LIMIT' }
];

const AdminPage = () => {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">System Admin Console</h1>
        <p className="text-slate-400">Monitor cluster telemetry, user registration volumes, and automated build pipelines.</p>
      </div>

      {/* Admin metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs text-slate-500 font-mono">CONCURRENT CONNECTIONS</span>
            <Users size={18} className="text-primary" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">14,204</div>
          <div className="text-xs text-slate-400">Peak loads within nominal bounds</div>
        </div>

        <div className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs text-slate-500 font-mono">SYS_INTELLIGENCE_LOAD</span>
            <Cpu size={18} className="text-secondary" />
          </div>
          <div className="text-3xl font-bold text-white mb-1">42%</div>
          <div className="text-xs text-green-400">AI agents responding within 180ms</div>
        </div>

        <div className="glass-card p-6">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs text-slate-500 font-mono">DEPLOYMENT POD STATUS</span>
            <ShieldAlert size={18} className="text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400 mb-1">2 / 2 Running</div>
          <div className="text-xs text-slate-400">Kubernetes services active</div>
        </div>
      </div>

      {/* Production Telemetry Logs */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Terminal size={18} className="text-accent animate-pulse" /> Live Deployment Event Logger
        </h3>
        <div className="bg-slate-950/80 rounded-xl p-4 border border-glass-border font-mono text-xs space-y-3 max-h-[300px] overflow-y-auto">
          {mockLogs.map((log, idx) => (
            <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between py-1.5 border-b border-slate-900 last:border-0">
              <div className="flex gap-2">
                <span className="text-slate-600">[{log.time}]</span>
                <span className="text-primary font-semibold">{log.user}</span>
                <span className="text-slate-400 font-medium">{log.action}</span>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold self-start md:self-auto ${
                log.status === 'SUCCESS' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
              }`}>
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
