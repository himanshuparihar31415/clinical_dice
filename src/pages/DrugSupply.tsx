import React, { useState } from 'react';
import { 
  Package, Truck, Thermometer, ShieldAlert, 
  Search, Filter, Plus, ChevronRight,
  Database, RefreshCw, BarChart, HardDrive,
  Box, MapPin, CheckCircle2, Clock
} from 'lucide-react';
import { IP_INVENTORY } from '../mockData';

export default function DrugSupply() {
  const [selectedSub, setSelectedSub] = useState('Central Depo');
  
  const stats = [
    { label: 'Total Kit Inventory', value: '12,450', sub: 'Across 12 Depots', color: 'blue' },
    { label: 'Active Shipments', value: '18', sub: '3 Pending Customs', color: 'amber' },
    { label: 'Low Stock Alerts', value: '4', sub: 'Sites 01, 09, 24, 88', color: 'rose' },
    { label: 'Quarantined Kits', value: '142', sub: 'Temperature Excursions', color: 'slate' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-2xl font-black text-slate-900 tracking-tight">Supply Chain & IRT</h1>
           <p className="text-sm text-slate-500 font-medium">Interactive Response Technology (IRT) for investigational product tracking and kit randomization</p>
        </div>
        <div className="flex border border-slate-200 rounded-xl overflow-hidden shadow-sm">
           <button className="px-5 py-2.5 bg-slate-900 text-white text-xs font-black uppercase tracking-widest">Inventory</button>
           <button className="px-5 py-2.5 bg-white text-slate-500 hover:text-slate-900 text-xs font-black uppercase tracking-widest transition-all">Shipments</button>
           <button className="px-5 py-2.5 bg-white text-slate-500 hover:text-slate-900 text-xs font-black uppercase tracking-widest border-l border-slate-100 transition-all">Randomization</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="card p-6 flex flex-col justify-between group active:scale-95 transition-all cursor-default">
             <div className="flex items-center justify-between mb-4">
               <div className={`p-2.5 rounded-xl bg-${s.color}-50 text-${s.color}-600 group-hover:bg-${s.color}-600 group-hover:text-white transition-all`}>
                  <Package size={20} />
               </div>
               <ShieldAlert size={14} className={s.color === 'rose' ? 'text-rose-600 animate-pulse' : 'text-slate-200'} />
             </div>
             <div>
                <div className="text-3xl font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{s.value}</div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{s.label}</div>
                <div className="text-[10px] font-bold text-slate-300 mt-0.5 truncate">{s.sub}</div>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
           {/* Main Inventory Card */}
           <div className="card shadow-xl shadow-slate-200/50">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                 <div className="flex items-center gap-4">
                    <Database size={20} className="text-blue-600" />
                    <h3 className="text-lg font-black text-slate-900 tracking-tight">IP Inventory Master Ledger</h3>
                 </div>
                 <div className="flex gap-2">
                    <div className="relative group">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={14} />
                       <input 
                          type="text" 
                          placeholder="Search batch, kit ID..." 
                          className="bg-white border border-slate-200 rounded-lg py-1.5 pl-9 pr-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                       />
                    </div>
                    <button className="px-4 py-1.5 bg-blue-600 text-white text-[11px] font-black uppercase rounded-lg hover:bg-blue-700 transition-all">Manual Entry</button>
                 </div>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-100">
                       <tr>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">KIT ID (IRT Record)</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Batch & Expiry</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Location</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cold Chain Status</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Distribution</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {IP_INVENTORY.map((item) => (
                         <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-5 underline decoration-blue-200 underline-offset-4 cursor-pointer hover:text-blue-600 decoration-2 transition-all">
                               <div className="text-xs font-black text-slate-900 group-hover:text-blue-600">{item.id}</div>
                               <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-0.5">TYPE: {item.kitType}</div>
                            </td>
                            <td className="px-6 py-5">
                               <div className="text-xs font-bold text-slate-700">{item.batchNumber}</div>
                               <div className="text-[10px] text-rose-500 font-black uppercase tracking-tight mt-0.5">EXP: {item.expiryDate}</div>
                            </td>
                            <td className="px-6 py-5">
                               <div className="flex items-center gap-2">
                                  <MapPin size={12} className="text-slate-300" />
                                  <div className="text-xs font-black text-slate-600">{item.location}</div>
                               </div>
                            </td>
                            <td className="px-6 py-5">
                               <div className="flex items-center gap-2 px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg w-fit border border-emerald-100 group">
                                  <Thermometer size={14} className="group-hover:scale-110 transition-transform" />
                                  <span className="text-[10px] font-black uppercase tracking-tight">4.2° C - PASS</span>
                               </div>
                            </td>
                            <td className="px-6 py-5">
                               <div className={`badge ${
                                  item.status === 'Assigned' ? 'badge-info' : item.status === 'Shipped' ? 'badge-warning' : 'badge-neutral'
                               }`}>
                                 {item.status}
                               </div>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>

           {/* Shipment Tracker Mock */}
           <div className="card p-8 group">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-lg font-black text-slate-900 tracking-tight">Active Supply Pipeline</h3>
                 <Truck className="text-blue-600 group-hover:translate-x-2 transition-all" size={24} />
              </div>
              <div className="space-y-4">
                 {[
                   { id: 'SHP-1024', destination: 'SITE-024 (Berlin)', status: 'In Transit', progress: 65 },
                   { id: 'SHP-1025', destination: 'SITE-001 (New York)', status: 'Customs Clearance', progress: 85 },
                   { id: 'SHP-1026', destination: 'SITE-088 (Tokyo)', status: 'Labeling', progress: 15 }
                 ].map((ship, i) => (
                   <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100 relative overflow-hidden">
                      <div className="flex justify-between items-center mb-3">
                         <div>
                            <span className="text-sm font-black text-slate-900 uppercase tracking-tight">{ship.id}</span>
                            <span className="mx-2 text-slate-300">→</span>
                            <span className="text-xs font-bold text-slate-600">{ship.destination}</span>
                         </div>
                         <div className="text-[10px] font-black uppercase text-blue-600 tracking-widest">{ship.status}</div>
                      </div>
                      <div className="w-full h-1.5 bg-white rounded-full overflow-hidden">
                         <div className="h-full bg-blue-600 rounded-full" style={{ width: `${ship.progress}%` }}></div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="space-y-8">
           <div className="card p-8 bg-blue-600 text-white relative overflow-hidden shadow-xl shadow-blue-200/50">
              <RefreshCw className="absolute -bottom-8 -right-8 w-32 h-32 opacity-10 animate-spin-slow" />
              <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-4 text-blue-100">Live IRT Integration</h3>
              <p className="text-lg font-bold leading-tight mb-8">
                 Current randomization sequence [RAND-942] identified. Next available block: <span className="text-slate-900 bg-white/90 px-1.5 rounded">KIT-9024_A</span>
              </p>
              <div className="space-y-3">
                 <div className="flex justify-between items-center text-[11px] font-black uppercase bg-blue-700/50 p-2 rounded-lg">
                    <span>Server Sync</span>
                    <span className="text-emerald-400">ACTIVE</span>
                 </div>
                 <div className="flex justify-between items-center text-[11px] font-black uppercase bg-blue-700/50 p-2 rounded-lg">
                    <span>Unblinding Auth</span>
                    <span className="text-rose-400">RESTRICTED</span>
                 </div>
              </div>
           </div>

           <div className="card p-8">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Regional Distribution</h3>
              <div className="space-y-6">
                 {[
                   { label: 'Americas (AMER)', v: '4.2k Kits', progress: 45 },
                   { label: 'Europe/Middle East (EMEA)', v: '6.8k Kits', progress: 75 },
                   { label: 'Asia Pacific (APAC)', v: '1.4k Kits', progress: 25 }
                 ].map((reg, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex justify-between items-center">
                         <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{reg.label}</div>
                         <div className="text-xs font-black text-slate-900">{reg.v}</div>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                         <div className="h-full bg-blue-500 rounded-full" style={{ width: `${reg.progress}%` }}></div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="card p-6 bg-slate-50 border-none group cursor-pointer hover:bg-slate-100 transition-all">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors shadow-sm">
                    <Box size={24} />
                 </div>
                 <div>
                    <h4 className="text-sm font-black text-slate-900 uppercase">Drug Accountability</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Verified Return Logs (2024)</p>
                 </div>
                 <ChevronRight size={20} className="ml-auto text-slate-200 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
