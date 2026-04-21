import React, { useState } from 'react';
import { 
  Users, Lock, Bell, Globe, 
  Database, Shield, CreditCard, HelpCircle,
  Plus, Search, Edit2, Trash2, Mail,
  ChevronRight, ToggleRight, Settings as SettingsIcon,
  ShieldAlert, Activity, CheckCircle2
} from 'lucide-react';
import { USERS } from '../mockData';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('User Management');

  const tabs = [
    { label: 'User Management', icon: Users },
    { label: 'System Roles', icon: Shield },
    { label: 'Notifications', icon: Bell },
    { label: 'Data & Privacy', icon: Database },
    { label: 'API & Integrations', icon: Globe },
    { label: 'General Configuration', icon: SettingsIcon },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-2xl font-black text-slate-900 tracking-tight">System Controls</h1>
           <p className="text-sm text-slate-500 font-medium">Global platform configuration, identity management, and governance protocols</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 items-start">
        {/* Navigation Sidebar */}
        <div className="xl:col-span-1 space-y-2">
           {tabs.map((tab) => (
             <button
               key={tab.label}
               onClick={() => setActiveTab(tab.label)}
               className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                 activeTab === tab.label 
                   ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' 
                   : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
               }`}
             >
                <tab.icon size={18} className={activeTab === tab.label ? 'text-blue-400' : 'text-slate-400'} />
                <span className="text-xs font-black uppercase tracking-widest">{tab.label}</span>
                {activeTab === tab.label && <ChevronRight size={14} className="ml-auto" />}
             </button>
           ))}
        </div>

        {/* Content Area */}
        <div className="xl:col-span-3">
          {activeTab === 'User Management' && (
            <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
               <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="relative w-full md:w-96 group">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
                     <input 
                        type="text" 
                        placeholder="Search users by name, email, or role..." 
                        className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-100 transition-all outline-none shadow-sm"
                     />
                  </div>
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all">
                     <Plus size={18} />
                     Onboard New Specialist
                  </button>
               </div>

               <div className="card overflow-hidden shadow-xl shadow-slate-200/50">
                  <table className="w-full text-left">
                     <thead className="bg-slate-50/50 border-b border-slate-100">
                        <tr>
                           <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">User Profile</th>
                           <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Designated role</th>
                           <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Region</th>
                           <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Security Status</th>
                           <th className="px-6 py-4"></th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100 bg-white">
                        {USERS.map((user) => (
                           <tr key={user.id} className="group hover:bg-slate-50/50 transition-colors">
                              <td className="px-6 py-5">
                                 <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                       <Users size={16} />
                                    </div>
                                    <div>
                                       <div className="text-sm font-black text-slate-900 tracking-tight">{user.name}</div>
                                       <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">{user.email}</div>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-5">
                                 <div className="text-xs font-black text-slate-700 uppercase tracking-tighter">{user.role}</div>
                              </td>
                              <td className="px-6 py-5">
                                 <div className="text-xs font-bold text-slate-500 uppercase tracking-tight">{user.region}</div>
                              </td>
                              <td className="px-6 py-5">
                                 <div className="badge badge-success text-[10px] px-2">{user.status}</div>
                              </td>
                              <td className="px-6 py-5">
                                 <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Edit2 size={16} /></button>
                                    <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all"><Mail size={16} /></button>
                                    <button className="p-2 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                                 </div>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {activeTab !== 'User Management' && (
            <div className="card p-24 text-center border-dashed border-2 bg-slate-50/50">
               <SettingsIcon size={48} className="mx-auto text-slate-200 mb-6 animate-spin-slow" />
               <h3 className="text-xl font-black text-slate-800 tracking-tight">System Configuration Access</h3>
               <p className="text-sm text-slate-500 font-medium max-w-sm mx-auto mt-2 italic">
                  Modification of global governance parameters requires Level 4 Security Clearance.
               </p>
               <div className="mt-8 flex gap-3 justify-center">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-12 h-1 bg-slate-200 rounded-full"></div>
                  ))}
               </div>
               <button className="mt-10 px-8 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-[0.2em] shadow-xl shadow-slate-900/20 hover:scale-105 transition-all">Request Authorization</button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
         <div className="card p-6 bg-slate-900 text-white relative overflow-hidden group hover:border-blue-600 transition-all border-4 border-transparent">
            <ShieldAlert size={80} className="absolute -bottom-4 -right-4 opacity-5 rotate-12 transition-transform group-hover:scale-110" />
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400 mb-4">Identity Protocol</h4>
            <p className="text-sm font-bold leading-tight">2FA/MFA Mandatory for all Global Monitors and Lead CRAs.</p>
            <div className="mt-6 flex items-center justify-between">
               <span className="text-[10px] uppercase font-black text-slate-500">Service Status</span>
               <CheckCircle2 size={16} className="text-emerald-500" />
            </div>
         </div>
         <div className="card p-6 bg-white relative overflow-hidden group hover:border-blue-100 transition-all border border-slate-200">
            <Activity size={80} className="absolute -bottom-4 -right-4 opacity-5 rotate-12 transition-transform group-hover:scale-110" />
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4">Audit Transparency</h4>
            <p className="text-sm font-bold leading-tight text-slate-900">Immutable blockchain-based audit logging active for all data transmissions.</p>
            <div className="mt-6 flex items-center justify-between">
               <span className="text-[10px] uppercase font-black text-slate-400">Verifying Nodes</span>
               <span className="text-[10px] font-black text-blue-600">8 ACTIVE</span>
            </div>
         </div>
         <div className="card p-6 bg-white border border-slate-200 flex flex-col justify-center items-center text-center">
            <HelpCircle size={32} className="text-slate-300 mb-2" />
            <span className="text-xs font-black uppercase tracking-widest text-slate-800">Support Terminal</span>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">24/7 GxP Assistance Available</p>
         </div>
      </div>
    </div>
  );
}
