import React from 'react';
import type { OperationsDashboardProps, MetricItem, TelemetryNode } from '@/../product/sections/operations-dashboard/types';
import { 
  Activity, 
  AlertOctagon, 
  Clock, 
  UserPlus, 
  Layers, 
  RefreshCcw, 
  ShieldCheck,
  Zap,
  Server,
  Cpu,
  ArrowUpRight
} from 'lucide-react';

export function OperationsDashboard({
  readinessScore,
  status,
  metrics,
  priorityDistribution,
  history,
  onMetricClick,
  onRefresh
}: OperationsDashboardProps) {
  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
      {/* Top Metrics Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricTile 
          label="Blockers" 
          value={metrics.blockers} 
          icon={<AlertOctagon size={18} />} 
          color="rose"
          onClick={() => onMetricClick?.('blockers')}
        />
        <MetricTile 
          label="Pending" 
          value={metrics.pending} 
          icon={<Clock size={18} />} 
          color="amber"
          onClick={() => onMetricClick?.('pending')}
        />
        <MetricTile 
          label="Unassigned" 
          value={metrics.unassigned} 
          icon={<UserPlus size={18} />} 
          color="slate"
          onClick={() => onMetricClick?.('unassigned')}
        />
        <MetricTile 
          label="Total Items" 
          value={metrics.totalItems} 
          icon={<Layers size={18} />} 
          color="cyan"
          onClick={() => onMetricClick?.('total')}
        />
      </section>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Central Readiness Gauge */}
        <section className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center relative overflow-hidden backdrop-blur-md group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          
          <div className="flex items-center justify-between w-full mb-8">
            <h3 className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-slate-500">Release Readiness Score</h3>
            <button onClick={onRefresh} className="p-2 text-slate-500 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-all">
              <RefreshCcw size={16} />
            </button>
          </div>

          <div className="relative w-64 h-64 mb-8">
            {/* SVG Gauge */}
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
              {/* Background Circle */}
              <circle
                className="text-slate-800"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
                r="40"
                cx="50"
                cy="50"
              />
              {/* Progress Circle */}
              <circle
                className="text-cyan-500 transition-all duration-1000 ease-out"
                strokeWidth="8"
                strokeDasharray={251.2}
                strokeDashoffset={251.2 - (251.2 * readinessScore) / 100}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="40"
                cx="50"
                cy="50"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-6xl font-heading font-bold tracking-tighter text-slate-50">{readinessScore}%</span>
              <span className="text-[10px] font-mono text-cyan-500/70 uppercase tracking-widest mt-1">Calculated Score</span>
            </div>
            
            {/* Decorative Glow */}
            <div className="absolute inset-0 rounded-full shadow-[0_0_50px_rgba(6,182,212,0.15)] pointer-events-none" />
          </div>

          <div className="bg-slate-950/60 border border-slate-800 px-6 py-2 rounded-full mb-8">
            <p className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck size={14} />
              Status: <span className="font-bold">{status}</span>
            </p>
          </div>

          {/* Priority Bar Sub-section */}
          <div className="w-full mt-auto pt-8 border-t border-slate-800/50">
            <div className="flex justify-between items-end mb-3">
              <h4 className="text-[10px] font-heading font-bold uppercase tracking-[0.15em] text-slate-500">Priority Distribution</h4>
              <p className="text-[10px] font-mono text-slate-400">Total Resolution Estimate: 14.2h</p>
            </div>
            <div className="h-4 w-full bg-slate-950 rounded-full overflow-hidden flex border border-slate-800">
              {priorityDistribution.map((item, idx) => (
                <div 
                  key={idx}
                  style={{ width: `${(item.count / metrics.totalItems) * 100}%` }}
                  className={`${getColorClass(item.color)} h-full transition-all hover:brightness-125 cursor-help relative group/segment`}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] px-2 py-1 rounded border border-slate-700 opacity-0 group-hover/segment:opacity-100 transition-opacity whitespace-nowrap z-20">
                    {item.label}: {item.count}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3">
              {priorityDistribution.map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${getDotColorClass(item.color)}`} />
                  <span className="text-[9px] font-heading font-bold uppercase tracking-tighter text-slate-500">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trends & Insights Sidebar */}
        <section className="space-y-6">
          {/* Release History Trend (Previously Telemetry) */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
            <h3 className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center gap-2">
              <Activity size={14} className="text-cyan-500" />
              Readiness Trend
            </h3>
            <div className="space-y-4">
              {history.map((h, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 hover:bg-slate-800/40 rounded-lg transition-colors">
                  <span className="text-[10px] font-mono text-slate-500">{new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <div className="flex-1 mx-4 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500/30" style={{ width: `${h.score}%` }} />
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold">{h.score}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Insights */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity size={80} />
            </div>
            <h3 className="text-xs font-heading font-bold uppercase tracking-[0.2em] text-slate-500 mb-6">Efficiency Insight</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Severity Index</span>
                <span className="text-xs font-mono text-cyan-400">4.2 (STABLE)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">MTTR Estimate</span>
                <span className="text-xs font-mono text-cyan-400">3.2 HOURS</span>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <button className="w-full py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-[10px] font-heading font-bold uppercase tracking-widest text-slate-400 hover:text-cyan-400 transition-all flex items-center justify-center gap-2">
                  View Detailed Metrics
                  <ArrowUpRight size={12} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// Helper Components

function MetricTile({ label, value, icon, color, onClick }: any) {
  const colorMap: any = {
    rose: 'text-rose-400 border-t-rose-500/50',
    amber: 'text-amber-400 border-t-amber-500/50',
    slate: 'text-slate-400 border-t-slate-500/50',
    cyan: 'text-cyan-400 border-t-cyan-500/50',
  };

  return (
    <button 
      onClick={onClick}
      className={`bg-slate-900/40 border border-slate-800 rounded-2xl p-6 border-t-2 ${colorMap[color]} text-left backdrop-blur-sm transition-all hover:bg-slate-800/60 hover:-translate-y-1 group active:scale-95`}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-slate-400 transition-colors">{label}</span>
        <div className={`p-2 rounded-lg bg-slate-950 border border-slate-800 group-hover:border-cyan-500/30 transition-colors ${colorMap[color].split(' ')[0]}`}>
          {icon}
        </div>
      </div>
      <span className="text-4xl font-heading font-bold tracking-tight text-slate-100">{value.toString().padStart(2, '0')}</span>
    </button>
  );
}

function getColorClass(color: string) {
  const map: any = {
    rose: 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.3)]',
    orange: 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.3)]',
    amber: 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]',
    cyan: 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.3)]',
  };
  return map[color] || 'bg-slate-500';
}

function getDotColorClass(color: string) {
  const map: any = {
    rose: 'bg-rose-500',
    orange: 'bg-orange-500',
    amber: 'bg-amber-500',
    cyan: 'bg-cyan-500',
  };
  return map[color] || 'bg-slate-500';
}
