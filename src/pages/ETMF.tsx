import React, { useState } from 'react';
import { 
  FolderTree, FileText, Search, Plus, 
  ChevronRight, MoreVertical, ShieldCheck, 
  History, Clock, Upload, Trash2, Edit,
  Download, Filter, Inbox, Folder
} from 'lucide-react';
import { TMF_DOCUMENTS } from '../mockData';

const FOLDER_TREE = [
  { id: '1', name: '01. Trial Management', items: 12 },
  { id: '2', name: '02. Regulatory', items: 45 },
  { id: '3', name: '03. IRB / IEC', items: 28 },
  { id: '4', name: '04. Site Management', items: 156 },
  { id: '5', name: '05. IP & Trial Supplies', items: 34 },
  { id: '6', name: '06. Safety / Pharmacovigilance', items: 89 },
  { id: '7', name: '07. Central Lab', items: 12 },
];

export default function ETMF() {
  const [selectedFolder, setSelectedFolder] = useState('4');

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-2xl font-black text-slate-900 tracking-tight">eTMF Master File</h1>
           <p className="text-sm text-slate-500 font-medium">DIA Reference Model 3.2.0 compliant digital document management</p>
        </div>
        <div className="flex gap-3">
           <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
              <Download size={18} />
              Export Full eTMF
           </button>
           <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all flex items-center gap-2">
              <Upload size={18} />
              Upload Document
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Directory Structure */}
        <div className="xl:col-span-1 space-y-6">
           <div className="card p-4 overflow-hidden">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 mb-4">Trial Zones</h3>
              <div className="space-y-1">
                 {FOLDER_TREE.map(folder => (
                   <button 
                    key={folder.id}
                    onClick={() => setSelectedFolder(folder.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                      selectedFolder === folder.id ? 'bg-blue-600 text-white shadow-xl' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                   >
                      <Folder size={18} className={selectedFolder === folder.id ? 'text-white' : 'text-blue-500'} />
                      <div className="flex-1 text-left">
                         <div className="text-xs font-bold truncate leading-tight">{folder.name}</div>
                         <div className={`text-[9px] font-black uppercase tracking-tighter ${selectedFolder === folder.id ? 'text-blue-200' : 'text-slate-400'}`}>
                            {folder.items} Electronic Records
                         </div>
                      </div>
                      {selectedFolder === folder.id && <ChevronRight size={14} />}
                   </button>
                 ))}
              </div>
           </div>

           <div className="card p-6 bg-slate-50 border-none">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4">Completeness Index</h4>
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black inline-block py-1 px-2 uppercase rounded-full text-emerald-600 bg-emerald-200">92%</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-black inline-block text-emerald-600">847 / 920 Required Docs</span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-white">
                  <div style={{ width: "92%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500"></div>
                </div>
              </div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight text-center leading-relaxed">System automatically detects missing essentials based on study phase.</p>
           </div>
        </div>

        {/* Document Grid */}
        <div className="xl:col-span-3 space-y-8">
           <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96 group">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                 <input 
                    type="text" 
                    placeholder="Search documents by UID, title, or metadata..." 
                    className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                 />
              </div>
              <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                 {['List View', 'Thumbnail View', 'Workflow'].map(v => (
                   <button key={v} className="px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-all">{v}</button>
                 ))}
              </div>
           </div>

           <div className="card shadow-xl shadow-slate-200/50">
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50/50 border-b border-slate-100">
                       <tr>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Document Registry</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type & Section</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date & Version</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quality Check</th>
                          <th className="px-6 py-4"></th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {TMF_DOCUMENTS.map((doc) => (
                         <tr key={doc.id} className="group hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-5">
                               <div className="flex items-center gap-3">
                                  <div className="p-2 bg-slate-100 rounded-lg text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                     <FileText size={16} />
                                  </div>
                                  <div>
                                     <div className="font-bold text-slate-900 text-sm tracking-tight">{doc.title}</div>
                                     <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-0.5">{doc.id}</div>
                                  </div>
                               </div>
                            </td>
                            <td className="px-6 py-5">
                               <div className="text-xs font-bold text-slate-700">{doc.zone}</div>
                               <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">Section 04.01 - Site Management</div>
                            </td>
                            <td className="px-6 py-5">
                               <div className="text-xs font-bold text-slate-700">{doc.uploadDate}</div>
                               <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">V 1.{Math.floor(Math.random()*9)}</div>
                            </td>
                            <td className="px-6 py-5">
                               <div className={`badge ${
                                  doc.status === 'Final' ? 'badge-success' : doc.status === 'Draft' ? 'badge-info' : 'badge-danger'
                               }`}>
                                 {doc.status}
                               </div>
                            </td>
                            <td className="px-6 py-5 text-right">
                               <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Quality Review">
                                     <ShieldCheck size={16} />
                                  </button>
                                  <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
                                     <History size={16} />
                                  </button>
                                  <button className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                                     <Trash2 size={16} />
                                  </button>
                               </div>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-center">
                 <button className="text-[11px] font-black uppercase text-slate-400 hover:text-slate-900 transition-all tracking-[0.2em]">Authorized Central Archive Interface V2.0</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
