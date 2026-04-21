import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  DollarSign, PieChart, TrendingDown, TrendingUp, 
  Search, Filter, Plus, ChevronRight,
  Database, FileText, Download, Wallet,
  CreditCard, BarChart4, Receipt, Activity,
  Users
} from 'lucide-react';
import { INVOICES, SITES } from '../mockData';

export default function Finance() {
  const [filter, setFilter] = useState('All');
  
  const stats = [
    { label: 'Total Budgeted', value: '$24.5M', sub: 'Across 12 Trials', color: 'blue' },
    { label: 'Total Paid out', value: '$8.2M', sub: '33.4% Utilitization', color: 'emerald' },
    { label: 'Pending Invoices', value: '$1.4M', sub: '42 Active Requests', color: 'amber' },
    { label: 'Projected Variance', value: '-$240K', sub: 'Under Budget', color: 'rose' },
  ];

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
           <h1 className="text-2xl font-black text-slate-900 tracking-tight">Financial Operations</h1>
           <p className="text-sm text-slate-500 font-medium">Tracking site payments, milestone benchmarks, and global CRO budget utilization</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
              <Download size={18} />
              Fiscal Report
           </button>
           <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-black shadow-lg shadow-black/20 transition-all">
              <Plus size={18} />
              Process Disbursement
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="card p-6 bg-white flex flex-col justify-between group cursor-default">
             <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-xl bg-${s.color}-50 text-${s.color}-600 group-hover:bg-${s.color}-600 group-hover:text-white transition-all`}>
                   <DollarSign size={20} />
                </div>
                {s.label === 'Projected Variance' ? <TrendingDown size={18} className="text-emerald-500" /> : <TrendingUp size={18} className="text-blue-500" />}
             </div>
             <div>
                <div className="text-3xl font-black text-slate-900 tracking-tighter">{s.value}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{s.label}</div>
                <div className="text-[10px] font-black text-slate-300 mt-1 uppercase tracking-tight">{s.sub}</div>
             </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
           {/* Invoices Table */}
           <div className="card shadow-xl shadow-slate-200/50">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <Receipt size={20} className="text-blue-600" />
                    <h3 className="text-lg font-black text-slate-900 tracking-tight">Active Accounts Payable</h3>
                 </div>
                 <div className="flex gap-2">
                    <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-100">
                       <button className="px-3 py-1 text-[10px] font-black uppercase text-slate-900 bg-white shadow-sm rounded-md">Pending</button>
                       <button className="px-3 py-1 text-[10px] font-black uppercase text-slate-500 hover:text-slate-900">Paid</button>
                    </div>
                 </div>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50/50">
                       <tr>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Invoice Unit</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Site Context</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Amount</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due Date</th>
                          <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Legal Status</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {INVOICES.map((inv) => {
                         const site = SITES.find(s => s.id === inv.siteId);
                         return (
                           <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors group">
                              <td className="px-6 py-5">
                                 <div className="font-black text-slate-900 text-sm tracking-tight group-hover:text-blue-600 transition-colors">{inv.id}</div>
                                 <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Voucher: V-9428-11</div>
                              </td>
                              <td className="px-6 py-5 text-sm font-bold text-slate-700">
                                 {site?.hospitalName}
                              </td>
                              <td className="px-6 py-5 text-sm font-black text-slate-900">
                                 ${inv.amount.toLocaleString()}
                              </td>
                              <td className="px-6 py-5 text-xs font-bold text-slate-500">
                                 {inv.dueDate}
                              </td>
                              <td className="px-6 py-5">
                                 <div className={`badge ${
                                    inv.status === 'Paid' ? 'badge-success' : inv.status === 'Overdue' ? 'badge-danger' : 'badge-warning'
                                 }`}>
                                   {inv.status}
                                 </div>
                              </td>
                           </tr>
                         );
                       })}
                    </tbody>
                 </table>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center">
                 <button className="text-[10px] font-black uppercase text-slate-400 hover:text-slate-900 transition-all tracking-[0.2em]">Authorized Central Audit Log v4.1</button>
              </div>
           </div>
        </div>

        <div className="space-y-8">
           <div className="card p-8 bg-slate-900 text-white relative overflow-hidden shadow-2xl shadow-slate-900/40">
              <div className="absolute top-0 right-0 p-12 opacity-10">
                 <Wallet size={120} className="rotate-12" />
              </div>
              <div className="relative z-10">
                 <h3 className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">Total Site Payments</h3>
                 <div className="text-4xl font-black mb-2">$4,281,000</div>
                 <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 mb-8">
                    <TrendingUp size={14} />
                    <span>$124k processed this week</span>
                 </div>
                 
                 <div className="space-y-4 pt-6 border-t border-slate-800">
                    <div className="flex justify-between items-center">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ACH Transfers</span>
                       <span className="text-sm font-black">$3.2M</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Wire Fees</span>
                       <span className="text-sm font-black">$24.8K</span>
                    </div>
                    <div className="flex justify-between items-center">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Direct Checks</span>
                       <span className="text-sm font-black">$1.06M</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="card p-8 group">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Quarterly Projections</h3>
                 <FinBarChart size={20} className="text-slate-200 group-hover:text-blue-600 transition-all" />
              </div>
              <div className="space-y-6">
                 {[
                   { label: 'Clinical Site Fees', v: 75, color: '#3b82f6' },
                   { label: 'CRO Management', v: 45, color: '#94a3b8' },
                   { label: 'Patient Travel', v: 12, color: '#f59e0b' }
                 ].map((item, i) => (
                   <div key={i} className="space-y-2">
                      <div className="flex justify-between items-center text-[11px] font-black text-slate-500 uppercase tracking-tight">
                         <span>{item.label}</span>
                         <span className="text-slate-900">{item.v}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                         <div className="h-full rounded-full" style={{ width: `${item.v}%`, backgroundColor: item.color }}></div>
                      </div>
                   </div>
                 ))}
              </div>
              <p className="text-[10px] text-center text-slate-300 font-bold mt-8 uppercase tracking-[0.2em]">Projection Accuracy: 98.4%</p>
           </div>
        </div>
      </div>
    </div>
  );
}

const FinBarChart = ({ className, size }: { className?: string, size?: number }) => (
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
    <path d="M13 17V9" />
    <path d="M18 17V5" />
    <path d="M8 17v-3" />
  </svg>
);
