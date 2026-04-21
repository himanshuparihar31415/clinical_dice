import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { 
  Plus, Search, Filter, MoreVertical, 
  ChevronRight, Calendar, Clock, Activity,
  Users, MapPin, DollarSign, FileText,
  BarChart3, Globe, ShieldAlert, BookOpen, X
} from 'lucide-react';
import { useStudies } from '../context/StudyContext';
import { SITES, PATIENTS } from '../mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { Study } from '../types';

const NewStudyModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { addStudy } = useStudies();
  const [formData, setFormData] = useState<Partial<Study>>({
    phase: 'Phase I',
    status: 'Recruiting',
    therapeuticArea: 'Oncology',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 31536000000).toISOString().split('T')[0],
    sitesCount: 0,
    enrolled: 0,
    target: 100
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudy: Study = {
      id: `CRO-${new Date().getFullYear()}-${formData.therapeuticArea?.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      title: formData.title || 'Untitled Study',
      protocolId: formData.protocolId || 'PRO-101',
      phase: formData.phase as any,
      status: formData.status as any,
      therapeuticArea: formData.therapeuticArea as any,
      sponsor: formData.sponsor || 'Self Sponsored',
      sitesCount: Number(formData.sitesCount),
      enrolled: Number(formData.enrolled),
      target: Number(formData.target),
      startDate: formData.startDate || '',
      endDate: formData.endDate || '',
    };
    addStudy(newStudy);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden"
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Launch New Protocol</h2>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Initiating clinical study master record</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Study Title</label>
              <input 
                required
                type="text" 
                placeholder="e.g. Phase III Immuno-Oncology..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Protocol ID</label>
              <input 
                required
                type="text" 
                placeholder="e.g. NSCLC-301"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                onChange={e => setFormData({...formData, protocolId: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Therapeutic Area</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all appearance-none"
                onChange={e => setFormData({...formData, therapeuticArea: e.target.value as any})}
              >
                <option value="Oncology">Oncology</option>
                <option value="Cardiology">Cardiology</option>
                <option value="CNS">CNS</option>
                <option value="Infectious Disease">Infectious Disease</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Study Phase</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all appearance-none"
                onChange={e => setFormData({...formData, phase: e.target.value as any})}
              >
                <option value="Phase I">Phase I</option>
                <option value="Phase II">Phase II</option>
                <option value="Phase III">Phase III</option>
                <option value="Phase IV">Phase IV</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sponsor Organization</label>
              <input 
                required
                type="text" 
                placeholder="e.g. BioGenix Solutions"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                onChange={e => setFormData({...formData, sponsor: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Enrollment Target</label>
              <input 
                required
                type="number" 
                placeholder="450"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                onChange={e => setFormData({...formData, target: Number(e.target.value)})}
              />
            </div>
          </div>
          
          <div className="pt-6 border-t border-slate-100 flex gap-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-6 bg-slate-100 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 py-3 px-6 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-600/20 transition-all"
            >
              Authorize & Launch
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const StudyList = () => {
  const { studies } = useStudies();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredStudies = studies.filter(s => {
    const matchesFilter = filter === 'All' || s.status === filter;
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase()) || 
                          s.id.toLowerCase().includes(search.toLowerCase()) ||
                          s.protocolId.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-8 space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Clinical Studies</h1>
          <p className="text-sm text-slate-500 font-medium">Global master registry of investigational protocols</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
        >
          <Plus size={18} />
          Launch New Study
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm overflow-x-auto w-full md:w-auto">
          {['All', 'Active', 'Recruiting', 'Completed', 'On Hold'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                filter === tab ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative group flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by ID, Title, TA..." 
              className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none shadow-sm font-medium"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-50 shadow-sm transition-all">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="card shadow-xl shadow-slate-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Study Identity</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Phase & Area</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Sponsor</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Enrollment</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Status</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Timelines</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <AnimatePresence mode="popLayout">
                {filteredStudies.map((study) => (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    key={study.id} 
                    className="group hover:bg-blue-50/30 transition-colors"
                  >
                    <td className="px-6 py-5">
                      <Link to={`/studies/${study.id}`} className="block group-hover:no-underline">
                        <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{study.id}</div>
                        <div className="font-black text-slate-900 text-sm max-w-xs truncate group-hover:text-blue-700 transition-colors">{study.title}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">PID: {study.protocolId}</div>
                      </Link>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                         <span className="text-[10px] font-black px-2 py-0.5 rounded bg-slate-100 text-slate-600 uppercase tracking-tighter">{study.phase}</span>
                         <span className="text-xs text-slate-500 font-black uppercase tracking-tight">{study.therapeuticArea}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-600 font-bold">{study.sponsor}</td>
                    <td className="px-6 py-5">
                      <div className="space-y-1.5 w-32">
                        <div className="flex items-center justify-between text-[10px] font-black text-slate-500 uppercase tracking-tighter">
                          <span>{study.enrolled} / {study.target}</span>
                          <span className="text-blue-600">{Math.round((study.enrolled / (study.target || 1)) * 100)}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(study.enrolled / (study.target || 1)) * 100}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-blue-600 rounded-full"
                          ></motion.div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className={`badge ${
                        study.status === 'Active' ? 'badge-success' : 
                        study.status === 'Recruiting' ? 'badge-info' : 
                        study.status === 'On Hold' ? 'badge-warning' : 'badge-neutral'
                      } text-[10px] px-2.5 py-1 font-black uppercase tracking-widest`}>
                        {study.status}
                      </div>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Start: <span className="text-slate-900 font-black">{study.startDate}</span></div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase mt-1">End: <span className="text-slate-900 font-black">{study.endDate}</span></div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                         <Link 
                          to={`/studies/${study.id}`} 
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                         >
                           <ChevronRight size={18} />
                         </Link>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <NewStudyModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

const StudyDetail = () => {
  const { id } = useParams();
  const { studies } = useStudies();
  const [activeTab, setActiveTab] = useState('Overview');
  const study = studies.find(s => s.id === id);

  if (!study) return (
    <div className="p-24 text-center">
       <ShieldAlert size={48} className="mx-auto text-rose-500 mb-6" />
       <h2 className="text-2xl font-black text-slate-900 uppercase">Unauthorized Protocol Access</h2>
       <p className="text-slate-500 font-medium mt-2">The requested study identifier {id} does not exist in the master registry.</p>
       <Link to="/studies" className="mt-8 inline-block px-8 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest">Return to Master List</Link>
    </div>
  );

  const tabs = ['Overview', 'Sites', 'Enrollment', 'Milestones', 'Budget', 'Documents'];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center gap-3 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
        <Link to="/studies" className="hover:text-blue-600 transition-colors">Studies</Link>
        <ChevronRight size={14} className="text-slate-300" />
        <span className="text-slate-900">{study.id}</span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-4 mb-3">
             <h1 className="text-3xl font-black text-slate-900 tracking-tight">{study.protocolId}</h1>
             <div className="badge badge-success text-xs px-3 py-1 font-black uppercase tracking-widest">{study.status}</div>
          </div>
          <p className="text-lg text-slate-500 font-bold max-w-3xl leading-relaxed">{study.title}</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
            <Activity size={18} className="text-blue-600" />
            Study Actions
          </button>
          <button className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-all flex items-center gap-2 shadow-lg shadow-slate-900/10">
            <FileText size={18} className="text-blue-400" />
            Export Protocol
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-px">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-b-2 whitespace-nowrap ${
              activeTab === tab 
                ? 'border-blue-600 text-blue-600 bg-blue-50/30' 
                : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-50/50'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {activeTab === 'Overview' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-8">
              <div className="card p-8 bg-slate-900 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 group-hover:rotate-45 transition-transform duration-700">
                   <ShieldAlert size={200} />
                </div>
                <div className="relative z-10">
                  <h3 className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Protocol Summary</h3>
                  <p className="text-xl leading-relaxed font-bold">
                    This global multicenter, randomized, double-blind study assesses the efficacy and safety of targeted therapy in patients with advance-stage NSCLC. Primary endpoint is Overall Survival (OS) with secondary endpoints focusing on PFS and QoL metrics.
                  </p>
                  <div className="grid grid-cols-3 gap-12 mt-12 bg-white/5 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                    <div>
                      <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Target Sites</div>
                      <div className="text-3xl font-black text-blue-400">{study.sitesCount}</div>
                    </div>
                    <div>
                      <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Current Enrollment</div>
                      <div className="text-3xl font-black text-emerald-400">{study.enrolled}</div>
                    </div>
                    <div>
                      <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">Phase</div>
                      <div className="text-3xl font-black text-amber-400">{study.phase}</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="card p-8">
                    <h4 className="font-black text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center gap-3">
                       <Clock size={18} className="text-blue-600" />
                       Upcoming Critical Dates
                    </h4>
                    <div className="space-y-4">
                       <div className="p-5 bg-slate-50 rounded-2xl flex items-center justify-between border-l-[6px] border-blue-600 group hover:bg-blue-50 transition-colors">
                          <span className="text-sm font-black text-slate-800">Interim Safety Analysis</span>
                          <span className="text-[10px] font-black text-blue-600 uppercase">Nov 15, 2024</span>
                       </div>
                       <div className="p-5 bg-slate-50 rounded-2xl flex items-center justify-between border-l-[6px] border-slate-300 group hover:bg-slate-100 transition-colors">
                          <span className="text-sm font-black text-slate-800">Database Lock Window</span>
                          <span className="text-[10px] font-black text-slate-500 uppercase">Jan 10, 2025</span>
                       </div>
                    </div>
                 </div>
                 <div className="card p-8">
                    <h4 className="font-black text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center gap-3">
                       <Users size={18} className="text-blue-600" />
                       Lead Study Team
                    </h4>
                    <div className="space-y-6">
                       {[
                         { name: 'Dr. Robert Chambers', role: 'Medical Monitor' },
                         { name: 'Jennifer Lopez', role: 'Global Lead CRA' },
                         { name: 'Sarah Mitchell', role: 'Data Manager' }
                       ].map((person, i) => (
                         <div key={i} className="flex items-center gap-4 group cursor-default">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-xs group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">{person.name[0]}</div>
                            <div>
                               <div className="text-sm font-black text-slate-900">{person.name}</div>
                               <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{person.role}</div>
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
            </div>
            <div className="space-y-8">
               <div className="card p-8">
                  <h4 className="font-black text-[11px] uppercase tracking-[0.2em] text-slate-400 mb-8">Enrollment Velocity</h4>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={[
                         { name: 'SITE-01', v: 45 }, { name: 'SITE-02', v: 38 }, { name: 'SITE-03', v: 52 }, { name: 'SITE-04', v: 12 }
                       ]}>
                         <Bar dataKey="v" radius={[6, 6, 0, 0]}>
                            { [45, 38, 52, 12].map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={index === 0 ? '#3b82f6' : '#e2e8f0'} />
                            )) }
                         </Bar>
                         <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} dy={10} />
                       </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-[10px] text-center text-slate-300 font-black uppercase mt-6 tracking-[0.2em]">Enrollment by Weighted Sites</p>
               </div>
               <div className="card p-8 bg-slate-50 border-none group hover:bg-slate-100 transition-colors">
                  <h4 className="font-black text-slate-900 mb-6 flex items-center gap-3">
                     <div className="p-2 bg-rose-100 rounded-lg text-rose-600 group-hover:scale-110 transition-transform"><ShieldAlert size={20} /></div>
                     <span className="text-xs uppercase tracking-widest">Safety Pulse</span>
                  </h4>
                  <div className="space-y-3">
                     <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                        <span className="text-[10px] font-black text-slate-500 uppercase">Related SAEs</span>
                        <span className="text-2xl font-black text-slate-900 tracking-tighter">2</span>
                     </div>
                     <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                        <span className="text-[10px] font-black text-slate-500 uppercase">Pending Review</span>
                        <span className="text-2xl font-black text-amber-600 tracking-tighter">4</span>
                     </div>
                  </div>
                  <button className="w-full mt-6 py-3 px-4 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-slate-900/20 active:scale-95 transition-all">View Safety Ledger</button>
               </div>
            </div>
          </div>
        )}
        {activeTab !== 'Overview' && (
          <div className="card p-24 text-center border-dashed border-2 bg-slate-50/50">
            <Activity size={48} className="mx-auto text-slate-200 mb-6 animate-pulse" />
            <h3 className="text-xl font-black text-slate-800 tracking-tight">Synchronizing Clinical Module</h3>
            <p className="text-sm text-slate-500 font-bold max-w-sm mx-auto mt-2 italic px-6 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
              Authenticating GxP credentials... Secure data stream active for {activeTab.toUpperCase()}.
            </p>
            <div className="flex justify-center gap-2 mt-8">
               {[...Array(3)].map((_, i) => (
                 <div key={i} className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }}></div>
               ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default function Studies() {
  return (
    <Routes>
      <Route path="/" element={<StudyList />} />
      <Route path="/:id" element={<StudyDetail />} />
    </Routes>
  );
}
