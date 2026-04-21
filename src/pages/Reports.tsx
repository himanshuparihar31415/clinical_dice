import React from 'react';
import { 
  BarChart3, PieChart, TrendingUp, Download, 
  Filter, Calendar, ChevronRight, Share2,
  FileText, Activity, Users, MapPin, 
  Database, RefreshCw, MessageSquare
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, ComposedChart, Scatter 
} from 'recharts';

import { useStudies } from '../context/StudyContext';
import { useSites } from '../context/SiteContext';
import { usePatients } from '../context/PatientContext';

export default function Reports() {
  const { studies } = useStudies();
  const { sites } = useSites();
  const { patients } = usePatients();

  // Aggregate site enrollment data from context
  const enrollmentData = sites.map(site => {
    const sitePatients = patients.filter(p => p.siteId === site.id && p.status === 'Enrolled');
    return {
      name: site.hospitalName.split(' ')[0] + ' ' + site.id.split('-')[1], // Shorten name
      actual: site.enrolled, // Or sitePatients.length if we want strict consistency
      target: site.target,
      quality: 95 // Mock quality for now
    };
  }).slice(0, 8);

  const safetyData = [
    { day: 'Day 1', events: 5, risk: 2 },
    { day: 'Day 5', events: 12, risk: 4 },
    { day: 'Day 10', events: 18, risk: 5 },
    { day: 'Day 15', events: 25, risk: 3 },
    { day: 'Day 20', events: 15, risk: 1 },
    { day: 'Day 25', events: 8, risk: 2 },
    { day: 'Day 30', events: 30, risk: 8 },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-2xl font-black text-slate-900 tracking-tight">Enterprise Analytics</h1>
           <p className="text-sm text-slate-500 font-medium">Cross-continental clinical data aggregation and visual risk stratification</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
              <Share2 size={18} />
              Schedule Export
           </button>
           <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">
              <Download size={18} />
              Analytics Deck (PDF)
           </button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 flex-col md:flex-row">
         <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm w-full md:w-auto overflow-x-auto">
            {['Protocol Health', 'Enrollment Master', 'Safety Trends', 'Site Performance'].map((tab, i) => (
               <button 
                key={tab} 
                className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                   i === 0 ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'
                }`}
               >
                  {tab}
               </button>
            ))}
         </div>
         <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600">
               <Calendar size={16} />
               Last 30 Days
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600">
               <Filter size={16} />
               Advanced Filter
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
         <div className="xl:col-span-2 space-y-8">
            <div className="card p-8">
               <div className="flex items-center justify-between mb-10">
                  <div>
                     <h3 className="text-xl font-black text-slate-900 tracking-tight">Site Enrollment Benchmarks</h3>
                     <p className="text-sm text-slate-500 font-medium">Actual vs Target enrollment capacity per investigative center</p>
                  </div>
                  <RefreshCw size={20} className="text-slate-200 hover:text-blue-600 transition-colors animate-spin-slow rotate-180" />
               </div>
               <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={enrollmentData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }} />
                        <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Bar dataKey="actual" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={32} />
                        <Bar dataKey="target" fill="#e2e8f0" radius={[6, 6, 0, 0]} barSize={32} />
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>

            <div className="card p-8 group">
               <div className="flex items-center justify-between mb-10">
                  <div>
                     <h3 className="text-xl font-black text-slate-900 tracking-tight">Global Risk Velocity</h3>
                     <p className="text-sm text-slate-500 font-medium">Temporal trend of adverse events vs risk thresholds</p>
                  </div>
                  <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                     <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-rose-500 rounded-full"></div> Critical Risk</div>
                     <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div> Standard Data</div>
                  </div>
               </div>
               <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                     <ComposedChart data={safetyData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="events" fill="#eff6ff" stroke="#3b82f6" strokeWidth={3} />
                        <Line type="monotone" dataKey="risk" stroke="#f43f5e" strokeWidth={3} dot={{ fill: '#f43f5e', r: 4 }} />
                     </ComposedChart>
                  </ResponsiveContainer>
               </div>
            </div>
         </div>

         <div className="space-y-8">
            <div className="card p-8 bg-slate-900 text-white relative overflow-hidden ring-4 ring-blue-600/10 h-fit">
               <Activity size={140} className="absolute -bottom-8 -right-8 text-blue-600 opacity-20 rotate-12" />
               <div className="relative z-10">
                  <h3 className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-6">Real-time Data Pulse</h3>
                  <div className="space-y-8">
                     <div>
                        <div className="text-4xl font-black mb-1">98.4<span className="text-blue-500 ml-1">%</span></div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Protocol Fidelity Rating</div>
                        <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
                           <div className="h-full bg-blue-500" style={{ width: '98%' }}></div>
                        </div>
                     </div>
                     <div>
                        <div className="text-4xl font-black mb-1">1.2<span className="text-rose-500 ml-1">d</span></div>
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Average Query Resolution</div>
                        <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
                           <div className="h-full bg-rose-500" style={{ width: '25%' }}></div>
                        </div>
                     </div>
                  </div>
                  <div className="mt-12 pt-8 border-t border-slate-800 flex items-center justify-between">
                     <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">Last Global Refresh</span>
                     <span className="text-xs font-black text-emerald-400 uppercase tracking-widest">Just Now</span>
                  </div>
               </div>
            </div>

            <div className="card p-8">
               <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Key Performance Drivers</h3>
               <div className="space-y-6">
                  {[
                    { label: 'Site Start-up Speed', score: 'Top 10%', icon: MapPin, color: 'emerald' },
                    { label: 'Patient Retention', score: '94.2%', icon: Users, color: 'blue' },
                    { label: 'Data Cleaning Flow', score: 'Optimized', icon: Database, color: 'amber' },
                    { label: 'Safety Response', score: 'Critical', icon: Activity, color: 'rose' }
                  ].map((p, i) => (
                    <div key={i} className="flex items-center gap-4 group cursor-pointer">
                       <div className={`p-2.5 rounded-xl bg-${p.color}-50 text-${p.color}-600 group-hover:scale-110 transition-all`}>
                          <p.icon size={20} />
                       </div>
                       <div className="flex-1">
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{p.label}</div>
                          <div className="text-sm font-black text-slate-900">{p.score}</div>
                       </div>
                       <ChevronRight size={18} className="text-slate-200 group-hover:text-slate-600 transition-colors" />
                    </div>
                  ))}
               </div>
               <button className="w-full mt-10 py-3 bg-slate-50 rounded-xl text-xs font-black uppercase text-slate-400 tracking-[0.2em] hover:bg-slate-100 hover:text-slate-900 transition-all">Download Metrics Ledger</button>
            </div>
         </div>
      </div>
    </div>
  );
}
