import React, { useState } from 'react';
import { 
  ShieldAlert, ShieldCheck, AlertTriangle, 
  Search, Filter, Download, ChevronRight,
  User, Activity, FileText, Clock, ExternalLink,
  MessageSquare, MoreHorizontal
} from 'lucide-react';
import { useStudies } from '../context/StudyContext';
import { usePatients } from '../context/PatientContext';
import { useSites } from '../context/SiteContext';
import { ADVERSE_EVENTS } from '../mockData';

export default function Safety() {
  const { studies } = useStudies();
  const { patients } = usePatients();
  const { sites } = useSites();
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');

  const filteredEvents = ADVERSE_EVENTS.filter(ae => {
    const p = patients.find(patient => patient.id === ae.patientId);
    const matchesSearch = ae.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ae.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === 'All' || ae.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const stats = [
    { label: 'Total AEs', value: ADVERSE_EVENTS.length, icon: Activity, color: 'blue' },
    { label: 'Total SAEs', value: ADVERSE_EVENTS.filter(e => e.isSAE).length, icon: ShieldAlert, color: 'rose' },
    { label: 'Related SAEs', value: ADVERSE_EVENTS.filter(e => e.isSAE && e.relationshipToDrug === 'Related').length, icon: AlertTriangle, color: 'amber' },
    { label: 'Pending Review', value: ADVERSE_EVENTS.filter(e => e.status === 'Reported').length, icon: Clock, color: 'indigo' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Pharmacovigilance & Safety</h1>
          <p className="text-sm text-slate-500 font-medium">Real-time medical monitoring and SAE reporting nexus</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
            <Download size={18} />
            CIOMS E2B/R3 XML
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 text-white rounded-xl text-sm font-bold hover:bg-rose-700 transition-all shadow-lg shadow-rose-600/20">
            <ShieldAlert size={18} />
            Report New SAE
          </button>
        </div>
      </div>

      {/* Safety Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="card p-6 flex flex-col justify-between group cursor-default">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-xl bg-${stat.color}-50 text-${stat.color}-600 group-hover:bg-${stat.color}-600 group-hover:text-white transition-all`}>
                <stat.icon size={20} />
              </div>
              <ChevronRight size={14} className="text-slate-300" />
            </div>
            <div>
               <div className="text-3xl font-black text-slate-900">{stat.value}</div>
               <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative group w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search events, terms, or subject names..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200 mr-2">
            {['All', 'Mild', 'Moderate', 'Severe'].map(label => (
              <button 
                key={label}
                onClick={() => setSeverityFilter(label)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${severityFilter === label ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:text-slate-900'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50">
            <Filter size={16} />
            Advanced
          </button>
        </div>
      </div>

      <div className="card shadow-xl shadow-slate-200/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Event Identity</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Subject & Study</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Clinical Data</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Causality</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEvents.map((ae) => {
                const patient = patients.find(p => p.id === ae.patientId);
                return (
                  <tr key={ae.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                       <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg shrink-0 ${ae.isSAE ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-100 text-slate-400'}`}>
                             <ShieldAlert size={14} />
                          </div>
                          <div>
                             <div className="font-black text-slate-900 text-sm tracking-tight">{ae.term}</div>
                             <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{ae.id}</div>
                          </div>
                       </div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="text-xs font-bold text-slate-800">{patient?.name}</div>
                       <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">{patient?.studyId} • {patient?.siteId}</div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                             ae.severity === 'Severe' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                             ae.severity === 'Moderate' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                             'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}>
                            {ae.severity}
                          </span>
                       </div>
                       <div className="text-[10px] text-slate-500 font-bold mt-1.5 flex items-center gap-1">
                          <Clock size={10} />
                          Onset: {ae.onsetDate}
                       </div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="text-xs font-bold text-slate-700">{ae.relationshipToDrug}</div>
                       <div className={`text-[10px] font-bold uppercase mt-1 ${ae.isSAE ? 'text-rose-600' : 'text-slate-400'}`}>
                          {ae.isSAE ? 'Serious Event' : 'Non-Serious'}
                       </div>
                    </td>
                    <td className="px-6 py-5">
                       <div className={`badge ${
                         ae.status === 'Resolved' ? 'badge-success' : 
                         ae.status === 'Follow-up' ? 'badge-info' : 
                         ae.status === 'Reported' ? 'badge-warning' : 'badge-neutral'
                       }`}>
                         {ae.status}
                       </div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Add Query">
                            <MessageSquare size={16} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
                             <MoreHorizontal size={16} />
                          </button>
                       </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredEvents.length === 0 && (
            <div className="py-24 text-center">
               <ShieldCheck size={48} className="mx-auto text-slate-100 mb-4" />
               <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">No matching safety events found</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pb-12">
         <div className="card p-8 group">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-lg font-black text-slate-900 tracking-tight">Causality Distribution</h3>
               <BarChart3 className="text-slate-200 group-hover:text-blue-600 transition-all" size={24} />
            </div>
            <div className="space-y-6">
               {[
                 { label: 'Related', v: 45, color: '#3b82f6' },
                 { label: 'Not Related', v: 38, color: '#94a3b8' },
                 { label: 'Possible', v: 12, color: '#f59e0b' },
                 { label: 'Inconclusive', v: 5, color: '#e2e8f0' }
               ].map((item, i) => (
                 <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[11px] font-black text-slate-600 uppercase tracking-widest">
                       <span>{item.label}</span>
                       <span>{item.v}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                       <div 
                        className="h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${item.v}%`, backgroundColor: item.color }}
                       ></div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="card p-8 bg-slate-900 text-white relative overflow-hidden">
            <ShieldAlert size={120} className="absolute -bottom-8 -right-8 opacity-10 rotate-12" />
            <div className="relative z-10 h-full flex flex-col justify-between">
               <div>
                  <h3 className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Urgent Medical Notice</h3>
                  <p className="text-xl font-bold leading-snug mb-2">Internal Safety Audit required for protocol [ALZ-305] due to 3 reported SAEs in past 48h.</p>
                  <p className="text-sm text-slate-400 font-medium italic">Safety review committee notified. Automatic recruitment hold placed on SITE-014.</p>
               </div>
               <div className="mt-8 flex gap-4">
                  <button className="px-5 py-2 bg-blue-600 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all">Review SAE Data</button>
                  <button className="px-5 py-2 bg-slate-800 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-slate-700 transition-all">Ignore Notification</button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}

const BarChart3 = ({ className, size }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M3 3v18h18" />
    <path d="M7 16h8" />
    <path d="M7 11h12" />
    <path d="M7 6h3" />
  </svg>
);
