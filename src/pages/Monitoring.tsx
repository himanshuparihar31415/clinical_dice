import React, { useState } from 'react';
import { 
  Activity, MapPin, Calendar, User, 
  CheckCircle2, Clock, AlertCircle, FileText,
  Search, Filter, ChevronRight, Plus,
  Camera, Map, ClipboardCheck, History
} from 'lucide-react';
import { MONITORING_VISITS } from '../mockData';
import { useStudies } from '../context/StudyContext';
import { useSites } from '../context/SiteContext';

export default function Monitoring() {
  const { studies } = useStudies();
  const { sites } = useSites();
  const [filter, setFilter] = useState('All');
  
  const stats = [
    { label: 'Visits Scheduled', value: '42', color: 'blue' },
    { label: 'Visits Completed', value: '186', color: 'emerald' },
    { label: 'Pending Reports', value: '14', color: 'amber' },
    { label: 'Critical Findings', value: '8', color: 'rose' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-2xl font-black text-slate-900 tracking-tight">Clinical Monitoring</h1>
           <p className="text-sm text-slate-500 font-medium">Oversight of site compliance, data integrity, and protocol adherence</p>
        </div>
        <div className="flex gap-3">
           <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 shadow-sm transition-all flex items-center gap-2">
              <ClipboardCheck size={18} />
              Visit Plan (2024)
           </button>
           <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2">
              <Plus size={18} />
              New Monitoring Report
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="card p-6 bg-white overflow-hidden relative group">
             <div className="relative z-10">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</div>
                <div className="text-3xl font-black text-slate-900">{s.value}</div>
             </div>
             <div className={`absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-all rotate-12 group-hover:scale-110 text-${s.color}-600`}>
                <Activity size={80} />
             </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 w-fit">
        {['All', 'Scheduled', 'In Progress', 'Completed', 'Report Pending'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-tighter transition-all ${
              filter === f ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="card shadow-xl shadow-slate-200/50 overflow-hidden">
        <table className="w-full text-left">
           <thead className="bg-slate-50/50 border-b border-slate-100">
             <tr>
               <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Visit Identity</th>
               <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Site & Monitor</th>
               <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date & Duration</th>
               <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Metric</th>
               <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
               <th className="px-6 py-4"></th>
             </tr>
           </thead>
           <tbody className="divide-y divide-slate-100">
             {MONITORING_VISITS.map((v) => {
               const site = sites.find(s => s.id === v.siteId);
               return (
                 <tr key={v.id} className="group hover:bg-slate-50/50 transition-colors">
                   <td className="px-6 py-5">
                      <div className="font-black text-slate-900 text-sm tracking-tight">{v.visitType} Visit</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{v.id}</div>
                   </td>
                   <td className="px-6 py-5">
                      <div className="text-xs font-bold text-slate-700">{site?.hospitalName}</div>
                      <div className="flex items-center gap-1.5 mt-1 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                         <User size={10} />
                         {v.craName}
                      </div>
                   </td>
                   <td className="px-6 py-5">
                      <div className="text-xs font-bold text-slate-700">{v.visitDate}</div>
                      <div className="text-[10px] text-slate-400 font-medium">2-Day Onsite Execution</div>
                   </td>
                   <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                         <div className="space-y-1">
                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Findings</div>
                            <div className="text-sm font-black text-slate-900">{v.findingsCount}</div>
                         </div>
                         <div className="h-6 w-px bg-slate-100"></div>
                         <div className="space-y-1">
                            <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">SDV %</div>
                            <div className="text-sm font-black text-blue-600">94%</div>
                         </div>
                      </div>
                   </td>
                   <td className="px-6 py-5">
                      <div className={`badge ${
                         v.status === 'Completed' ? 'badge-success' : v.status === 'Scheduled' ? 'badge-neutral' : 'badge-warning'
                      }`}>
                        {v.status}
                      </div>
                   </td>
                   <td className="px-6 py-5 text-right">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                        <FileText size={18} />
                      </button>
                   </td>
                 </tr>
               );
             })}
           </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
         <div className="xl:col-span-2 card p-8 group">
            <h3 className="text-lg font-black text-slate-900 tracking-tight mb-8">Clinical Monitoring Activity</h3>
            <div className="h-[300px] bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 overflow-hidden relative">
               <Map className="absolute inset-0 w-full h-full text-slate-200 opacity-20" />
               <div className="relative text-center p-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white">
                  <div className="flex gap-1 justify-center mb-4">
                     {[...Array(5)].map((_, i) => (
                       <div key={i} className="w-1.5 h-6 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}></div>
                     ))}
                  </div>
                  <h4 className="font-black text-slate-900 uppercase tracking-widest text-xs">Real-time Telemetry Enabled</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">Active Monitor Tracking across 24 Centers</p>
               </div>
            </div>
         </div>
         <div className="card p-8">
            <h3 className="text-lg font-black text-slate-900 tracking-tight mb-6">Recent Findings</h3>
            <div className="space-y-6">
               {[
                 { type: 'Critical', site: 'SITE-024', desc: 'Informed Consent date discrepancy for Subj-001.', status: 'Open' },
                 { type: 'Major', site: 'SITE-003', desc: 'Expired IVRS manual identified in binder.', status: 'Closed' },
                 { type: 'Minor', site: 'SITE-081', desc: 'Temp log missing entry for Oct 12.', status: 'Open' }
               ].map((f, i) => (
                 <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 cursor-pointer transition-all">
                    <div className="flex items-center justify-between mb-2">
                       <span className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${
                         f.type === 'Critical' ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-600'
                       }`}>
                         {f.type}
                       </span>
                       <span className="text-[10px] font-bold text-slate-400">{f.site}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-700 leading-normal">{f.desc}</p>
                    <div className="mt-3 flex items-center justify-between">
                       <span className={`text-[9px] font-black uppercase ${f.status === 'Open' ? 'text-rose-600' : 'text-emerald-600'}`}>{f.status}</span>
                       <ChevronRight size={14} className="text-slate-300" />
                    </div>
                 </div>
               ))}
               <button className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-2">
                  <History size={16} />
                  Resolution History
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
