import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Activity, MessageSquare, Settings, LogOut, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const Layout = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Builder', path: '/builder', icon: <FileText size={20} /> },
    { name: 'Analyzer', path: '/analyzer', icon: <Activity size={20} /> },
    { name: 'AI Assistant', path: '/chatbot', icon: <MessageSquare size={20} /> },
    { name: 'Admin Panel', path: '/admin', icon: <ShieldAlert size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-darker">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-64 glass-card m-4 flex flex-col justify-between"
      >
        <div>
          <div className="p-6 text-2xl font-bold text-gradient neon-glow tracking-wider">
            ResumeX AI
          </div>
          <nav className="mt-6">
            <ul className="space-y-2 px-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                      location.pathname === item.path
                        ? 'bg-primary/20 text-primary border border-primary/30 shadow-[0_0_10px_var(--color-primary-glow)]'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    {item.icon}
                    <span className="font-medium">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="p-4 border-t border-glass-border">
          <Link
            to="/"
            className="flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </Link>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
};

export default Layout;
