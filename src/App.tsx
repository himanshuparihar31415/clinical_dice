import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { PatientProvider } from './context/PatientContext';
import { SiteProvider } from './context/SiteContext';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  MapPin, 
  Activity, 
  FileEdit, 
  ShieldAlert, 
  FolderTree, 
  Package, 
  DollarSign, 
  BarChart3, 
  Settings,
  Bell,
  Search,
  User,
  ChevronRight,
  LogOut,
  HelpCircle,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Utility for Tailwind class merging */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Page component imports (we will build/update these)
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Studies = React.lazy(() => import('./pages/Studies'));
const Patients = React.lazy(() => import('./pages/Patients'));
const Sites = React.lazy(() => import('./pages/Sites'));
const Monitoring = React.lazy(() => import('./pages/Monitoring'));
const EDC = React.lazy(() => import('./pages/EDC'));
const Safety = React.lazy(() => import('./pages/Safety'));
const ETMF = React.lazy(() => import('./pages/ETMF'));
const DrugSupply = React.lazy(() => import('./pages/DrugSupply'));
const Finance = React.lazy(() => import('./pages/Finance'));
const Reports = React.lazy(() => import('./pages/Reports'));
const SettingsPage = React.lazy(() => import('./pages/Settings'));

const NavItem = ({ to, icon: Icon, label, collapsed }: { to: string, icon: any, label: string, collapsed: boolean }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group no-underline mx-2",
        isActive 
          ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
          : "text-slate-400 hover:text-white hover:bg-slate-800"
      )}
    >
      <Icon size={20} className={cn("shrink-0", isActive ? "text-white" : "group-hover:text-white")} />
      {!collapsed && (
        <span className="font-medium truncate text-sm">
          {label}
        </span>
      )}
    </Link>
  );
};

const Sidebar = ({ collapsed, setCollapsed }: { collapsed: boolean, setCollapsed: (v: boolean) => void }) => {
  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 260 }}
      className="h-screen bg-[#0F172A] text-white sticky top-0 flex flex-col shrink-0 z-20 shadow-xl"
    >
      {/* Brand */}
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-600/20">
          <ShieldAlert size={22} strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-bold text-lg tracking-tight whitespace-nowrap"
          >
            Clinical Curator
            <div className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mt-[-2px]">
              Enterprise CRO
            </div>
          </motion.div>
        )}
      </div>

      {/* Main Nav */}
      <div className="flex-1 overflow-y-auto py-6 space-y-1 custom-scrollbar">
        <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" collapsed={collapsed} />
        <NavItem to="/studies" icon={BookOpen} label="Studies" collapsed={collapsed} />
        <NavItem to="/patients" icon={Users} label="Patients" collapsed={collapsed} />
        <NavItem to="/sites" icon={MapPin} label="Sites" collapsed={collapsed} />
        <NavItem to="/monitoring" icon={Activity} label="Monitoring" collapsed={collapsed} />
        <NavItem to="/edc" icon={FileEdit} label="EDC / eCRF" collapsed={collapsed} />
        <NavItem to="/safety" icon={ShieldAlert} label="Safety & AE" collapsed={collapsed} />
        <NavItem to="/etmf" icon={FolderTree} label="eTMF Documents" collapsed={collapsed} />
        <NavItem to="/drug-supply" icon={Package} label="Drug Supply" collapsed={collapsed} />
        <NavItem to="/finance" icon={DollarSign} label="Finance" collapsed={collapsed} />
        <NavItem to="/reports" icon={BarChart3} label="Reports & Analytics" collapsed={collapsed} />
      </div>

      {/* Footer Nav */}
      <div className="p-2 border-t border-slate-800 bg-slate-900/50">
        <NavItem to="/settings" icon={Settings} label="Settings" collapsed={collapsed} />
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all group"
        >
          <div className={cn("shrink-0 transition-transform duration-300", !collapsed && "rotate-180")}>
            <ChevronRight size={20} />
          </div>
          {!collapsed && <span className="text-sm font-medium">Collapse Menu</span>}
        </button>
      </div>
    </motion.aside>
  );
};

const Header = () => {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search studies, patients, or sites..." 
            className="w-full bg-slate-100 border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all outline-none"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
          <HelpCircle size={20} />
        </button>
        
        <div className="h-8 w-px bg-slate-200 mx-2"></div>
        
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-bold text-slate-900">Dr. Sarah Mitchell</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Monitor</div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shadow-sm">
            <img 
              src="https://picsum.photos/seed/sarah/100/100" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

const LoadingState = () => (
  <div className="flex-1 flex items-center justify-center bg-slate-50">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      <span className="text-slate-500 font-medium animate-pulse">Initializing Protocol...</span>
    </div>
  </div>
);

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <React.Suspense fallback={<LoadingState />}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/studies/*" element={<Studies />} />
              <Route path="/patients/*" element={<Patients />} />
              <Route path="/sites/*" element={<Sites />} />
              <Route path="/monitoring" element={<Monitoring />} />
              <Route path="/edc" element={<EDC />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/etmf" element={<ETMF />} />
              <Route path="/drug-supply" element={<DrugSupply />} />
              <Route path="/finance" element={<Finance />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </React.Suspense>
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <StudyProvider>
        <PatientProvider>
          <SiteProvider>
            <AppLayout />
          </SiteProvider>
        </PatientProvider>
      </StudyProvider>
    </BrowserRouter>
  );
}
