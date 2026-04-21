import React, { useState } from 'react';
import { Routes, Route, Link, useParams } from 'react-router-dom';
import { 
  Users, Search, Filter, MoreVertical, 
  ChevronRight, Calendar, User, Clock,
  FileText, ShieldAlert, CheckCircle2, AlertCircle,
  Activity, ArrowRight, X
} from 'lucide-react';
import { useStudies } from '../context/StudyContext';
import { usePatients } from '../context/PatientContext';
import { useSites } from '../context/SiteContext';
import { ADVERSE_EVENTS } from '../mockData';
import { motion, AnimatePresence } from 'motion/react';
import { Patient } from '../types';

const RegisterParticipantModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { studies, incrementEnrollment } = useStudies();
  const { addPatient } = usePatients();
  const { sites } = useSites();
  const [formData, setFormData] = useState<Partial<Patient>>({
    status: 'Screening',
    sex: 'Male',
    age: 45,
    enrollmentDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPatient: Patient = {
      id: `SUB-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formData.name || 'Anonymous Subject',
      studyId: formData.studyId || studies[0]?.id || '',
      siteId: formData.siteId || sites[0]?.id || '',
      age: Number(formData.age),
      sex: formData.sex as any,
      enrollmentDate: formData.enrollmentDate || '',
      status: formData.status as any,
      lastVisit: new Date().toISOString().split('T')[0],
      nextVisit: new Date(Date.now() + 1209600000).toISOString().split('T')[0] // +14 days
    };
    addPatient(newPatient);
    if (newPatient.status === 'Enrolled') {
      incrementEnrollment(newPatient.studyId);
    }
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
            <h2 className="text-xl font-black text-slate-900 tracking-tight uppercase">Register New Participant</h2>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Initiating clinical registry for new subject</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name / Identifier</label>
              <input 
                required
                type="text" 
                placeholder="e.g. John Doe or S-123"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Assigned Study</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                onChange={e => setFormData({...formData, studyId: e.target.value})}
              >
                {studies.map(s => (
                  <option key={s.id} value={s.id}>{s.protocolId} - {s.title.substring(0, 30)}...</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Investigational Site</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                onChange={e => setFormData({...formData, siteId: e.target.value})}
              >
                {sites.map(s => (
                  <option key={s.id} value={s.id}>{s.hospitalName} ({s.id})</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Initial Status</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                onChange={e => setFormData({...formData, status: e.target.value as any})}
              >
                <option value="Screening">Screening</option>
                <option value="Enrolled">Enrolled</option>
                <option value="Screen Failed">Screen Failed</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Age</label>
                <input 
                  required
                  type="number" 
                  defaultValue={45}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  onChange={e => setFormData({...formData, age: Number(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sex</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  onChange={e => setFormData({...formData, sex: e.target.value as any})}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Registry Date</label>
              <input 
                required
                type="date" 
                defaultValue={new Date().toISOString().split('T')[0]}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                onChange={e => setFormData({...formData, enrollmentDate: e.target.value})}
              />
            </div>
          </div>
          
          <div className="pt-6 border-t border-slate-100 flex gap-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-6 bg-slate-100 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-all font-mono"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 py-3 px-6 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-600/20 transition-all font-mono"
            >
              Sign & Register
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const PatientList = () => {
  const { studies } = useStudies();
  const { patients } = usePatients();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'All' || p.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Patient Registry</h1>
          <p className="text-sm text-slate-500 font-medium">Cross-protocol longitudinal participant monitoring</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => alert("Loading Master Screening Log for multi-protocol integration...")}
            className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            Mass Screening Log
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
          >
            Register New Participant
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative group w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by ID, Name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
          {['All', 'Screening', 'Enrolled', 'Completed', 'Withdrawn'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all whitespace-nowrap border ${
                filter === tab ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="card shadow-xl shadow-slate-200/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Subject Identity</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Study Context</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Demographics</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Visits</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.map((patient) => {
                const study = studies.find(s => s.id === patient.studyId);
                return (
                  <tr key={patient.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <Link to={`/patients/${patient.id}`} className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs shadow-sm ring-1 ring-blue-100 uppercase">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-sm">{patient.name}</div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{patient.id}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-xs font-bold text-slate-700">{study?.protocolId || patient.studyId}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">{patient.siteId}</div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-xs font-bold text-slate-700">{patient.age}Y • {patient.sex}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">Enrolled: {patient.enrollmentDate}</div>
                    </td>
                    <td className="px-6 py-5">
                      <div className={`badge ${
                        patient.status === 'Completed' ? 'badge-success' : 
                        patient.status === 'Enrolled' ? 'badge-info' : 
                        patient.status === 'Withdrawn' ? 'badge-danger' : 'badge-neutral'
                      }`}>
                        {patient.status}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-xs text-slate-500 font-medium">Last: <span className="text-slate-900 font-bold">{patient.lastVisit}</span></div>
                      <div className="text-xs text-slate-500 font-medium mt-1">Next: <span className="text-blue-600 font-bold">{patient.nextVisit}</span></div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <Link to={`/patients/${patient.id}`} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all inline-block">
                        <ArrowRight size={18} />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <AnimatePresence>
        {isModalOpen && (
          <RegisterParticipantModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

const PatientDetail = () => {
  const { id } = useParams();
  const { studies } = useStudies();
  const { patients } = usePatients();
  const patient = patients.find(p => p.id === id);
  const study = studies.find(s => s.id === patient?.studyId);
  const aes = ADVERSE_EVENTS.filter(ae => ae.patientId === id);

  if (!patient) return <div className="p-12 text-center text-slate-500 font-bold">Subject Record Not Found</div>;

  return (
    <div className="p-8 space-y-8 animate-in slide-in-from-right duration-500 pb-20">
      <div className="flex items-center gap-3 text-slate-400 text-sm font-bold uppercase tracking-widest">
        <Link to="/patients" className="hover:text-blue-600 transition-colors">Registry</Link>
        <ChevronRight size={14} />
        <span className="text-slate-900">{patient.id}</span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
           {/* Summary Header */}
           <div className="card p-8 flex flex-col md:flex-row gap-8 items-center bg-white">
              <div className="w-24 h-24 rounded-3xl bg-slate-100 flex items-center justify-center text-slate-400 ring-4 ring-slate-50 shrink-0">
                 <User size={48} />
              </div>
              <div className="flex-1 text-center md:text-left">
                 <div className="flex flex-col md:flex-row md:items-center gap-4 mb-2">
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">{patient.name}</h1>
                    <div className="badge badge-info text-[11px] px-3">{patient.status}</div>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-4">
                    <div>
                       <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Study</div>
                       <div className="text-sm font-black text-slate-800">{study?.protocolId}</div>
                    </div>
                    <div>
                       <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Age / Sex</div>
                       <div className="text-sm font-black text-slate-800">{patient.age}Y • {patient.sex}</div>
                    </div>
                    <div>
                       <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Enrollment</div>
                       <div className="text-sm font-black text-slate-800">{patient.enrollmentDate}</div>
                    </div>
                    <div>
                       <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Informed Consent</div>
                       <div className="flex items-center gap-1.5">
                          <CheckCircle2 size={16} className="text-emerald-500" />
                          <span className="text-xs font-black text-emerald-600">SIGNED</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Visit Timeline Mock */}
           <div className="card p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-8 flex items-center gap-2">
                 <Calendar size={20} className="text-blue-600" />
                 Visit Schedule & Compliance
              </h3>
              <div className="flex items-center gap-4 overflow-x-auto pb-6 custom-scrollbar">
                 {[
                   { label: 'Screening', status: 'completed', date: '2024-03-10' },
                   { label: 'Baseline (Day 1)', status: 'completed', date: '2024-03-12' },
                   { label: 'Visit 2 (Week 4)', status: 'completed', date: '2024-04-10' },
                   { label: 'Visit 3 (Week 8)', status: 'completed', date: '2024-06-10' },
                   { label: 'Visit 4 (Week 12)', status: 'upcoming', date: '2024-11-15' },
                   { label: 'End of Study', status: 'upcoming', date: '2025-03-12' }
                 ].map((v, i, arr) => (
                   <React.Fragment key={i}>
                     <div className="text-center min-w-[120px] shrink-0">
                        <div className={`mx-auto w-10 h-10 rounded-full flex items-center justify-center mb-3 transition-all ${
                          v.status === 'completed' ? 'bg-emerald-50 text-emerald-600 shadow-md ring-2 ring-emerald-100' : 'bg-slate-50 text-slate-300 ring-2 ring-slate-100'
                        }`}>
                           {v.status === 'completed' ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                        </div>
                        <div className="text-[10px] font-bold text-slate-900 uppercase tracking-tight">{v.label}</div>
                        <div className="text-[10px] text-slate-400 font-bold mt-1 tracking-tighter">{v.date}</div>
                     </div>
                     {i !== arr.length - 1 && (
                        <div className="h-px w-20 bg-slate-100 shrink-0 mt-[-20px]"></div>
                     )}
                   </React.Fragment>
                 ))}
              </div>
           </div>

           {/* eCRF Forms */}
           <div className="card p-8">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                 <FileText size={20} className="text-blue-600" />
                 eCRF Transmission Status
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[
                   { label: 'Demographics', progress: 100 },
                   { label: 'Medical History', progress: 100 },
                   { label: 'Inclusion/Exclusion', progress: 100 },
                   { label: 'Adverse Events', progress: 65 },
                   { label: 'Vitals (Cycle 1)', progress: 100 },
                   { label: 'Lab Reports', progress: 20 }
                 ].map((form, i) => (
                    <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-all cursor-pointer">
                       <div className="flex justify-between items-center mb-3">
                          <span className="text-xs font-bold text-slate-800 uppercase tracking-tight">{form.label}</span>
                          <span className="text-[10px] font-black text-blue-600">{form.progress}%</span>
                       </div>
                       <div className="w-full h-1.5 bg-white rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 ${form.progress === 100 ? 'bg-emerald-500' : 'bg-blue-600'}`}
                            style={{ width: `${form.progress}%` }}
                          ></div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="space-y-8">
           <div className="card p-6 border-rose-100 bg-rose-50/10">
              <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
                 <ShieldAlert size={20} className="text-rose-600" />
                 Medical Vigilance
              </h3>
              {aes.length > 0 ? (
                <div className="space-y-4">
                  {aes.map((ae, i) => (
                    <div key={i} className="p-4 bg-white rounded-xl border border-rose-100 shadow-sm relative overflow-hidden group">
                       <div className="flex items-start gap-3">
                          <div className={`p-1.5 rounded-lg shrink-0 ${ae.isSAE ? 'bg-rose-600 text-white shadow-lg' : 'bg-amber-100 text-amber-600'}`}>
                             <ShieldAlert size={14} />
                          </div>
                          <div>
                             <div className="text-sm font-black text-slate-900 group-hover:text-rose-600 transition-colors uppercase tracking-tight leading-4">{ae.term}</div>
                             <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-1">{ae.onsetDate} • {ae.severity}</div>
                          </div>
                       </div>
                       {ae.isSAE && (
                          <div className="absolute top-0 right-0 p-2">
                             <div className="w-2 h-2 bg-rose-600 rounded-full animate-ping"></div>
                          </div>
                       )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                   <CheckCircle2 size={32} className="mx-auto text-emerald-300 mb-3" />
                   <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">No Logged Adverse Events</div>
                </div>
              )}
           </div>

           <div className="card p-6">
              <h3 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-[0.1em]">Study Team Notes</h3>
              <div className="space-y-4">
                 <div className="text-[11px] leading-relaxed text-slate-600 font-medium italic p-3 bg-slate-50 rounded-lg border-l-2 border-slate-200">
                   "Patient showing good compliance with medication regimen. Lab reports from V3 pending review."
                 </div>
                 <div className="text-[11px] leading-relaxed text-slate-600 font-medium italic p-3 bg-slate-50 rounded-lg border-l-2 border-slate-200">
                   "V4 scheduled for 2024-11-15. Confirmation call placed."
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default function Patients() {
  return (
    <Routes>
      <Route path="/" element={<PatientList />} />
      <Route path="/:id" element={<PatientDetail />} />
    </Routes>
  );
}
