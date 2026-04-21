import React, { useState } from 'react';
import { 
  FileEdit, Search, Filter, BookOpen, 
  MessageSquare, AlertCircle, CheckCircle2, 
  Clock, Database, ArrowRight, Table,
  BarChart2, ShieldCheck, HelpCircle
} from 'lucide-react';
import { useStudies } from '../context/StudyContext';

export default function EDC() {
  const { studies } = useStudies();
  const [selectedStudy, setSelectedStudy] = useState(studies[0]?.id);

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-2xl font-black text-slate-900 tracking-tight">Electronic Data Capture</h1>
           <p className="text-sm text-slate-500 font-medium">Precision clinical data management, eCRF workflows, and real-time query resolution</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
           <button className="px-5 py-2 rounded-lg text-xs font-black uppercase bg-slate-900 text-white shadow-md">Data Entry</button>
           <button className="px-5 py-2 rounded-lg text-xs font-black uppercase text-slate-500 hover:text-slate-900">Query Portal</button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Sidebar Selection */}
        <div className="xl:col-span-1 space-y-6">
           <div className="card p-6">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Select Clinical Context</h3>
              <div className="space-y-2">
                 {studies.map(s => (
                   <button 
                    key={s.id}
                    onClick={() => setSelectedStudy(s.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      selectedStudy === s.id ? 'bg-blue-50 border-blue-200 ring-2 ring-blue-100' : 'bg-white border-slate-100 hover:bg-slate-50'
                    }`}
                   >
                      <div className="text-[10px] font-black text-blue-600 uppercase tracking-tighter">{s.id}</div>
                      <div className="text-sm font-bold text-slate-900 line-clamp-1 truncate">{s.title}</div>
                   </button>
                 ))}
              </div>
           </div>

           <div className="card p-6 bg-slate-900 text-white relative overflow-hidden">
              <ShieldCheck className="absolute -top-6 -right-6 text-emerald-500 opacity-20 w-32 h-32" />
              <div className="relative z-10">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-2">21 CFR Part 11</h4>
                 <p className="text-sm font-bold leading-snug">Environment certified for electronic signatures and records audit trails.</p>
                 <div className="mt-4 flex items-center gap-2 text-[10px] uppercase font-black text-slate-400 tracking-tighter">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                   Compliant Instance
                 </div>
              </div>
           </div>
        </div>

        {/* Main Interface */}
        <div className="xl:col-span-3 space-y-8">
           {/* Metrics Grid */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Clean Forms', value: '4,281', icon: CheckCircle2, color: 'emerald' },
                { label: 'Total Queries', value: '1,042', icon: HelpCircle, color: 'amber' },
                { label: 'Open DCFs', value: '231', icon: MessageSquare, color: 'rose' }
              ].map((m, i) => (
                <div key={i} className="card p-6 flex items-center gap-5">
                   <div className={`p-3 rounded-2xl bg-${m.color}-50 text-${m.color}-600`}>
                      <m.icon size={24} />
                   </div>
                   <div>
                      <div className="text-2xl font-black text-slate-900">{m.value}</div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.label}</div>
                   </div>
                </div>
              ))}
           </div>

           {/* Data Grid Placeholder */}
           <div className="card shadow-xl shadow-slate-200/50">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                 <h3 className="text-lg font-black text-slate-900 tracking-tight">Recent Source Data Transcripts</h3>
                 <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-200 transition-all">
                       <Table size={14} />
                       Grid View
                    </button>
                    <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-200 transition-all">
                       <BarChart2 size={14} />
                       Metrics
                    </button>
                 </div>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50/50 border-b border-slate-100">
                       <tr>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Form Name</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subject</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Visit</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Queries</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Modified</th>
                          <th className="px-6 py-4"></th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {[
                         { name: 'Vital Signs', subj: '001-024', visit: 'Day 1 Baseline', queries: 0, date: '2024-10-21 14:20' },
                         { name: 'Medical History', subj: '003-012', visit: 'Screening', queries: 2, date: '2024-10-21 13:45' },
                         { name: 'Physical Exam', subj: '001-081', visit: 'Week 4 Visit', queries: 0, date: '2024-10-21 11:10' },
                         { name: 'Adverse Event Log', subj: '004-202', visit: 'Unscheduled', queries: 1, date: '2024-10-21 10:05' },
                         { name: 'Inclusion Criteria', subj: '002-003', visit: 'Screening', queries: 0, date: '2024-10-20 16:30' }
                       ].map((f, i) => (
                         <tr key={i} className="group hover:bg-slate-50/50 transition-colors cursor-pointer">
                            <td className="px-6 py-4 text-sm font-bold text-slate-900 uppercase tracking-tight">{f.name}</td>
                            <td className="px-6 py-4 text-xs font-bold text-slate-600">{f.subj}</td>
                            <td className="px-6 py-4 text-xs font-bold text-slate-600 uppercase tracking-tighter">{f.visit}</td>
                            <td className="px-6 py-4">
                               {f.queries > 0 ? (
                                  <div className="flex items-center gap-1.5 text-rose-600 font-black text-xs">
                                     <AlertCircle size={14} />
                                     {f.queries} Open
                                  </div>
                               ) : (
                                  <CheckCircle2 size={16} className="text-emerald-500" />
                               )}
                            </td>
                            <td className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{f.date}</td>
                            <td className="px-6 py-4 text-right">
                               <ArrowRight size={18} className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center">
                 <button className="text-[10px] font-black uppercase text-slate-400 hover:text-slate-900 transition-all tracking-[0.2em]">Enter Historical Data Vault</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
