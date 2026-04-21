import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  BookOpen, 
  MapPin, 
  ShieldAlert, 
  TrendingUp, 
  Activity, 
  DollarSign, 
  MessageSquare,
  Clock,
  Calendar,
  ChevronRight,
  Globe
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, AreaChart, Area 
} from 'recharts';
import { useStudies } from '../context/StudyContext';
import { useSites } from '../context/SiteContext';
import { usePatients } from '../context/PatientContext';
import { STUDIES, AUDIT_LOGS } from '../mockData';

const ENROLLMENT_TREND = [
  { month: 'Oct 23', actual: 2100, projected: 2000 },
  { month: 'Nov 23', actual: 2300, projected: 2200 },
  { month: 'Dec 23', actual: 2450, projected: 2400 },
  { month: 'Jan 24', actual: 2800, projected: 2600 },
  { month: 'Feb 24', actual: 3000, projected: 2900 },
  { month: 'Mar 24', actual: 3200, projected: 3100 },
  { month: 'Apr 24', actual: 3350, projected: 3300 },
  { month: 'May 24', actual: 3500, projected: 3500 },
  { month: 'Jun 24', actual: 3650, projected: 3700 },
  { month: 'Jul 24', actual: 3750, projected: 3800 },
  { month: 'Aug 24', actual: 3820, projected: 3850 },
  { month: 'Sep 24', actual: 3847, projected: 3900 },
];

const UPCOMING_MILESTONES = [
  { study: 'NSCLC-301', milestone: 'Central Lab Sweep', date: '2024-10-25', status: 'On Track' },
  { study: 'ALZ-305', milestone: 'Interim Analysis', date: '2024-11-02', status: 'Action Required' },
  { study: 'ARR-202', milestone: 'Last Patient In', date: '2024-11-15', status: 'On Track' },
  { study: 'MEL-204', milestone: 'IRB Renewal', date: '2024-11-20', status: 'Pending' },
];

export default function Dashboard() {
  const { studies } = useStudies();
  const { sites } = useSites();
  const { patients } = usePatients();

  const totalEnrolled = studies.reduce((acc, s) => acc + s.enrolled, 0);
  const activeStudiesCount = studies.filter(s => s.status === 'Active' || s.status === 'Recruiting').length;
  const activeSitesCount = sites.length;
  const totalQueries = patients.length * 2 + 15; // Semi-dynamic mock

  const KPI_DATA = [
    { label: 'Active Studies', value: activeStudiesCount.toString(), icon: BookOpen, color: 'blue', trend: '+1' },
    { label: 'Enrolled Patients', value: totalEnrolled.toLocaleString(), icon: Users, color: 'emerald', trend: '+124' },
    { label: 'Sites Active', value: activeSitesCount.toString(), icon: MapPin, color: 'amber', trend: '+3' },
    { label: 'Open Queries', value: totalQueries.toString(), icon: MessageSquare, color: 'indigo', trend: '-12' },
    { label: 'SAEs This Month', value: '7', icon: ShieldAlert, color: 'rose', trend: '0' },
    { label: 'Budget Utilization', value: '74%', icon: DollarSign, color: 'cyan', trend: '+2.4%' },
  ];

  const phaseCounts = {
    'Phase I': studies.filter(s => s.phase === 'Phase I').length,
    'Phase II': studies.filter(s => s.phase === 'Phase II').length,
    'Phase III': studies.filter(s => s.phase === 'Phase III').length,
    'Phase IV': studies.filter(s => s.phase === 'Phase IV').length,
  };

  const PHASE_DISTRIBUTION = [
    { name: 'Phase I', value: phaseCounts['Phase I'], color: '#94a3b8' },
    { name: 'Phase II', value: phaseCounts['Phase II'], color: '#60a5fa' },
    { name: 'Phase III', value: phaseCounts['Phase III'], color: '#3b82f6' },
    { name: 'Phase IV', value: phaseCounts['Phase IV'], color: '#1d4ed8' },
  ].filter(p => p.value > 0);
  return (
    <div className="p-8 space-y-8 pb-12">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {KPI_DATA.map((kpi, i) => (
          <div key={i} className="card p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-${kpi.color}-50 text-${kpi.color}-600`}>
                <kpi.icon size={20} />
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                kpi.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 
                kpi.trend.startsWith('-') ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
              }`}>
                {kpi.trend}
              </span>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{kpi.value}</div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{kpi.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="xl:col-span-2 card p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Enrollment Trend</h3>
              <p className="text-sm text-slate-500 font-medium">Global participant enrollment vs projections</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              <div className="flex items-center gap-1.5 font-sans">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                Actual
              </div>
              <div className="flex items-center gap-1.5 font-sans">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-200"></div>
                Projected
              </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ENROLLMENT_TREND}>
                <defs>
                  <linearGradient id="enrollmentGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#enrollmentGradient)" />
                <Area type="monotone" dataKey="projected" stroke="#e2e8f0" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="card p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-1">Study Distribution</h3>
          <p className="text-sm text-slate-500 font-medium mb-8">Breakdown by trial phase</p>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PHASE_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {PHASE_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend layout="vertical" verticalAlign="middle" align="right" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Table */}
        <div className="xl:col-span-2 card">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Upcoming Milestones</h3>
            <button className="text-blue-600 text-xs font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Study ID</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Milestone</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Date</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {UPCOMING_MILESTONES.map((m, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-bold text-slate-700 text-sm">{m.study}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-600 text-sm font-medium">{m.milestone}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-sm">{m.date}</td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${
                        m.status === 'On Track' ? 'bg-emerald-50 text-emerald-600' : 
                        m.status === 'Action Required' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Clock size={20} className="text-blue-600" />
            Recent Activity
          </h3>
          <div className="space-y-6">
            {AUDIT_LOGS.slice(0, 5).map((log, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="relative">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-blue-600 shrink-0 z-10 relative group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Activity size={16} />
                  </div>
                  {i !== 4 && (
                    <div className="absolute top-9 left-1/2 -translate-x-1/2 w-px h-full bg-slate-100"></div>
                  )}
                </div>
                <div className="pb-6">
                  <div className="text-sm font-bold text-slate-900">{log.action}</div>
                  <div className="text-xs text-slate-500 mt-0.5 font-medium">{log.details}</div>
                  <div className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-tight">{log.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-2 py-3 text-sm font-bold text-slate-500 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
            View Audit Trail
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Global Presence Map (SVG Placeholder) */}
      <div className="card p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Global Site Footprint</h3>
            <p className="text-sm text-slate-500 font-medium">94 active investigation centers across 12 countries</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
              <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Active Centers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-200"></div>
              <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">Planned Expansion</span>
            </div>
          </div>
        </div>
        <div className="aspect-[21/9] bg-slate-50 rounded-2xl flex items-center justify-center overflow-hidden relative">
          <Globe className="text-slate-200 w-96 h-96 absolute -bottom-24 -right-12 opacity-50" />
          <div className="relative text-center z-10 px-8">
             {/* Map Mockup with Dots */}
             <div className="w-[800px] h-[300px] relative">
                {/* Random Activity Dots */}
                {[...Array(15)].map((_, i) => (
                   <motion.div 
                     key={i}
                     initial={{ scale: 0 }}
                     animate={{ scale: 1 }}
                     transition={{ delay: i * 0.1 }}
                     className="absolute w-2 h-2 bg-blue-600 rounded-full"
                     style={{ 
                       top: `${Math.random() * 80 + 10}%`, 
                       left: `${Math.random() * 80 + 10}%`,
                       boxShadow: '0 0 10px rgba(59,130,246,0.8)'
                     }}
                   />
                ))}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                   <svg viewBox="0 0 1000 400" className="w-full h-full fill-slate-300">
                      <path d="M150,150 Q400,50 850,250 T950,350" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" />
                   </svg>
                </div>
             </div>
             <p className="text-slate-400 font-medium uppercase tracking-[0.2em] text-xs mt-4">Geo-Spatial Monitoring Active</p>
          </div>
        </div>
      </div>
    </div>
  );
}
