import React, { useState } from 'react';
import { Routes, Route, Link, useParams } from 'react-router-dom';
import { 
  Plus, Search, Filter, MoreVertical, 
  ChevronRight, MapPin, User, Activity, BookOpen,
  CheckCircle2, AlertCircle, Clock, LayoutGrid,
  List, Globe, Download, Phone, Mail,
  TrendingUp, FileCheck
} from 'lucide-react';
import { MONITORING_VISITS } from '../mockData';
import { useStudies } from '../context/StudyContext';
import { useSites } from '../context/SiteContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SiteList = () => {
  const { studies } = useStudies();
  const { sites } = useSites();
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSites = sites.filter(s => 
    s.hospitalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Active Sites</h1>
          <p className="text-sm text-slate-500 font-medium">Monitoring site initiation, IRB status, and investigator performance</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200 shadow-sm mr-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-900'}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button 
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'table' ? 'bg-slate-900 text-white' : 'text-slate-400 hover:text-slate-900'}`}
            >
              <List size={18} />
            </button>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
            <Plus size={18} />
            Add Investigation Center
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative group w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by ID, Hospital, Country..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50">
            <Globe size={16} />
            All Regions
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50">
            <Filter size={16} />
            Status Filter
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSites.map(site => (
            <div key={site.id} className="card hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
              <div className="p-6 border-b border-slate-50">
                 <div className="flex items-start justify-between mb-4">
                    <div className="p-2.5 bg-slate-100 rounded-xl text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                       <MapPin size={24} />
                    </div>
                    <div className={`badge ${
                      site.status === 'Active' ? 'badge-success' : 'badge-warning'
                    }`}>
                      {site.status}
                    </div>
                 </div>
                 <Link to={`/sites/${site.id}`} className="block">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">{site.hospitalName}</h3>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{site.id} • {site.country}</div>
                 </Link>
              </div>
              <div className="p-6 bg-slate-50/50">
                 <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-xs uppercase">
                       {site.piName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                       <div className="text-xs font-bold text-slate-800">{site.piName}</div>
                       <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Principal Investigator</div>
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enrollment</div>
                       <div className="text-sm font-black text-slate-900">{site.enrolled} / {site.target}</div>
                       <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-600 rounded-full" 
                            style={{ width: `${(site.enrolled/site.target)*100}%` }}
                          ></div>
                       </div>
                    </div>
                    <div className="space-y-1">
                       <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">IRB Status</div>
                       <div className="flex items-center gap-1.5">
                          {site.irbStatus === 'Approved' ? <CheckCircle2 size={14} className="text-emerald-500" /> : <Clock size={14} className="text-amber-500" />}
                          <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">{site.irbStatus}</span>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="p-4 flex items-center justify-between border-t border-slate-50 bg-white rounded-b-xl">
                 <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Last Visited: {site.lastMonitoringVisit}</div>
                 <Link to={`/sites/${site.id}`} className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                    <ChevronRight size={18} />
                 </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card shadow-md">
           <table className="w-full text-left">
              <thead className="bg-slate-50/50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Institutional Detail</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">PI / Location</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Enrolled</th>
                  <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">IRB Status</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSites.map(site => (
                  <tr key={site.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                       <Link to={`/sites/${site.id}`}>
                          <div className="font-bold text-slate-900 text-sm">{site.hospitalName}</div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{site.id}</div>
                       </Link>
                    </td>
                    <td className="px-6 py-5">
                       <div className="text-sm font-bold text-slate-700">{site.piName}</div>
                       <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{site.country}</div>
                    </td>
                    <td className="px-6 py-5">
                       <div className={`badge ${site.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>{site.status}</div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="font-bold text-slate-900 text-sm">{site.enrolled} / {site.target}</div>
                    </td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-1.5">
                          {site.irbStatus === 'Approved' ? <CheckCircle2 size={14} className="text-emerald-500" /> : <Clock size={14} className="text-amber-500" />}
                          <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">{site.irbStatus}</span>
                       </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                       <Link to={`/sites/${site.id}`} className="p-2 text-slate-400 hover:text-blue-600 rounded-lg">
                          <ChevronRight size={20} />
                       </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      )}
    </div>
  );
};

const SiteDetail = () => {
  const { id } = useParams();
  const { studies } = useStudies();
  const { sites } = useSites();
  const site = sites.find(s => s.id === id);
  const study = studies.find(s => s.id === site?.studyId);
  const visits = MONITORING_VISITS.filter(v => v.siteId === id);

  if (!site) return <div className="p-12 text-center text-slate-500 font-bold uppercase tracking-widest">Site Record Not Found</div>;

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-right duration-500 pb-20">
      {/* Header */}
      <div className="flex items-center gap-3 text-slate-400 text-sm font-bold uppercase tracking-widest">
        <Link to="/sites" className="hover:text-blue-600 transition-colors">Institutions</Link>
        <ChevronRight size={14} />
        <span className="text-slate-900">{site.id}</span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
           {/* Detailed Card */}
           <div className="card p-8 bg-white overflow-hidden relative border-t-8 border-t-blue-600">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                 <div className="space-y-4">
                    <div className="flex items-center gap-3">
                       <h1 className="text-3xl font-black text-slate-900 tracking-tight">{site.hospitalName}</h1>
                       <div className="badge badge-success text-[10px] px-3">{site.status}</div>
                    </div>
                    <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-500">
                       <div className="flex items-center gap-2">
                          <MapPin size={18} className="text-blue-600" />
                          {site.country}
                       </div>
                       <div className="flex items-center gap-2">
                          <User size={18} className="text-blue-600" />
                          {site.piName}
                       </div>
                       <div className="flex items-center gap-2">
                          <BookOpen size={18} className="text-blue-600" />
                          {study?.protocolId}
                       </div>
                    </div>
                 </div>
                 <div className="flex gap-3 shrink-0">
                    <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm">
                       <Phone size={20} />
                    </button>
                    <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm">
                       <Mail size={20} />
                    </button>
                    <button className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-black hover:bg-black transition-all shadow-lg shadow-black/20">
                       Schedule Visit
                    </button>
                 </div>
              </div>
           </div>

           {/* Metrics Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { label: 'Patient Retention', value: '98.5%', trend: '+0.5%', color: 'blue' },
                { label: 'Avg Query Time', value: '1.2 Days', trend: '-2h', color: 'emerald' },
                { label: 'Enrollment Health', value: 'High', trend: 'Stable', color: 'amber' }
              ].map((m, i) => (
                <div key={i} className="card p-6 bg-white flex items-center justify-between">
                   <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{m.label}</div>
                      <div className="text-xl font-black text-slate-900">{m.value}</div>
                   </div>
                   <div className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                     m.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                   }`}>
                      {m.trend}
                   </div>
                </div>
              ))}
           </div>

           {/* Performance Charts */}
           <div className="card p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-8 flex items-center gap-2">
                 <TrendingUp size={20} className="text-blue-600" />
                 Enrollment Statistics
              </h3>
              <div className="h-64">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { day: 'Mon', v: 4 }, { day: 'Tue', v: 7 }, { day: 'Wed', v: 2 }, 
                      { day: 'Thu', v: 9 }, { day: 'Fri', v: 5 }, { day: 'Sat', v: 1 }, { day: 'Sun', v: 0 }
                    ]}>
                       <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                       <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                       <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                       <Tooltip />
                       <Bar dataKey="v" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                 </ResponsiveContainer>
              </div>
           </div>
        </div>

        <div className="space-y-8">
           {/* Monitoring History */}
           <div className="card p-6">
              <h3 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-widest flex items-center gap-2">
                 <Activity size={18} className="text-blue-600" />
                 Monitoring Log
              </h3>
              <div className="space-y-5">
                 {visits.map((v, i) => (
                   <div key={i} className="flex gap-4 group">
                      <div className="relative">
                         <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                            <Clock size={16} />
                         </div>
                         {i !== visits.length-1 && <div className="absolute top-8 left-1/2 -translate-x-1/2 w-px h-full bg-slate-100"></div>}
                      </div>
                      <div className="pb-5">
                         <div className="text-xs font-bold text-slate-800">{v.visitType} Visit</div>
                         <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">{v.visitDate} • {v.craName}</div>
                         <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 rounded text-[9px] font-black text-slate-500 uppercase tracking-widest transition-all hover:bg-slate-200 cursor-pointer">
                            View Report
                         </div>
                      </div>
                   </div>
                 ))}
                 <button className="w-full py-3 bg-slate-50 rounded-xl text-xs font-black text-slate-400 uppercase tracking-widest hover:bg-slate-100 hover:text-slate-900 transition-all">
                    Full Monitoring Ledger
                 </button>
              </div>
           </div>

           {/* Completion Checklist */}
           <div className="card p-6">
              <h3 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-widest flex items-center gap-2">
                 <FileCheck size={18} className="text-emerald-600" />
                 Regulatory Readiness
              </h3>
              <div className="space-y-4">
                 {[
                   { label: 'CVs / Medical Licenses', status: 'done' },
                   { label: 'Lab Certification', status: 'done' },
                   { label: 'IB Receipt Confirmation', status: 'done' },
                   { label: 'IRB Annual Progress', status: 'pending' },
                   { label: 'Delegation of Authority', status: 'done' }
                 ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl border border-slate-100">
                       <span className="text-[11px] font-bold text-slate-600 uppercase tracking-tight">{item.label}</span>
                       {item.status === 'done' ? (
                         <CheckCircle2 size={16} className="text-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]" />
                       ) : (
                         <AlertCircle size={16} className="text-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.3)] animate-pulse" />
                       )}
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default function Sites() {
  return (
    <Routes>
      <Route path="/" element={<SiteList />} />
      <Route path="/:id" element={<SiteDetail />} />
    </Routes>
  );
}
