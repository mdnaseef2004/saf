import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  FileCheck, 
  MessageSquare, 
  Settings, 
  GraduationCap, 
  Zap,
  ShieldCheck,
  History
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/admin' },
  { icon: <Users size={20} />, label: 'Applications', path: '/admin/applications' },
  { icon: <FileCheck size={20} />, label: 'Verification', path: '/admin/verification' },
  { icon: <MessageSquare size={20} />, label: 'Interviews', path: '/admin/interviews' },
  { icon: <ShieldCheck size={20} />, label: 'Scholars', path: '/admin/scholars' },
];

const programItems = [
  { icon: <Zap size={20} />, label: 'Scholar Spark', path: '/admin/scholar-spark' },
  { icon: <History size={20} />, label: 'Audit Logs', path: '/admin/logs' },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();

  const isNavItemActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-outline-variant z-50 flex flex-col">
      <div className="p-xl border-b border-outline-variant flex items-center gap-sm">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white shadow-low">
          <GraduationCap size={24} />
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-lg leading-none text-primary">SAF</span>
          <span className="text-[10px] uppercase tracking-widest text-outline font-bold mt-1">Admin Portal</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-md space-y-xl">
        <div className="space-y-sm">
          <p className="px-md text-[10px] font-bold text-outline uppercase tracking-widest mb-md">Main Menu</p>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-md px-md py-3 rounded-lg font-semibold text-sm transition-all ${
                isNavItemActive(item.path)
                  ? 'bg-primary text-white shadow-low'
                  : 'text-on-surface-variant hover:bg-surface hover:text-primary'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>

        <div className="space-y-sm pt-xl">
          <p className="px-md text-[10px] font-bold text-outline uppercase tracking-widest mb-md">Special Programs</p>
          {programItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-md px-md py-3 rounded-lg font-semibold text-sm transition-all ${
                isNavItemActive(item.path)
                  ? 'bg-primary text-white'
                  : 'text-on-surface-variant hover:bg-surface hover:text-primary'
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="p-md border-t border-outline-variant bg-surface-container-low">
        <div className="p-md rounded-xl bg-white border border-outline-variant shadow-low">
          <div className="flex items-center gap-sm mb-sm">
            <div className="w-8 h-8 rounded-full bg-primary-fixed text-primary font-bold flex items-center justify-center text-xs">
              SA
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold truncate">Sheikh Admin</span>
              <span className="text-[10px] text-outline font-medium">Super Admin</span>
            </div>
          </div>
          <Link to="/login" className="flex items-center justify-center gap-2 py-2 text-[10px] font-bold uppercase tracking-widest text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            Sign Out
          </Link>
        </div>
      </div>
    </aside>
  );
};
