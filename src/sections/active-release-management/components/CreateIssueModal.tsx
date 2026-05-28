import React, { useState } from 'react';
import type { IssuePriority, Issue, User } from '@/../product/sections/active-release-management/types';
import { 
  X, 
  AlertCircle, 
  ShieldAlert, 
  Send, 
  ChevronDown, 
  Paperclip, 
  Link as LinkIcon,
  Users,
  Box,
  Bug,
  Activity
} from 'lucide-react';

interface CreateIssueModalProps {
  onClose: () => void;
  onCreate: (issue: Partial<Issue>, pushToDiscord: boolean) => void;
  availableUsers: User[];
}

export function CreateIssueModal({ onClose, onCreate, availableUsers }: CreateIssueModalProps) {
  const [formData, setFormData] = useState<Partial<Issue>>({
    title: '',
    description: '',
    priority: 'P1-HIGH',
    status: 'Open',
    type: 'Functional',
    module: 'Checkout',
    detectedStage: 'Staging',
    expectedDetectionStage: 'DevTesting',
    assignees: []
  });
  
  const [isCtaDropdownOpen, setIsCtaDropdownOpen] = useState(false);
  const [pushToDiscord, setPushToDiscord] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate(formData, pushToDiscord);
  };

  const toggleAssignee = (user: User) => {
    const isAssigned = formData.assignees?.some(u => u.name === user.name);
    setFormData({
      ...formData,
      assignees: isAssigned 
        ? formData.assignees?.filter(u => u.name !== user.name)
        : [...(formData.assignees || []), user]
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-8 py-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
              <Bug size={20} />
            </div>
            <div>
              <h3 className="text-lg font-heading font-bold text-slate-100 uppercase tracking-tight">Report <span className="text-cyan-500">New Issue</span></h3>
              <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Release Stabilization Phase • Command Center</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-all"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6">
          {/* Left Column: Core Details */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                Issue Title <span className="text-rose-500">*</span>
              </label>
              <input 
                autoFocus
                required
                type="text"
                placeholder="Brief summary of the bug..."
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Bug Type</label>
                <div className="relative">
                  <select 
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 appearance-none cursor-pointer"
                  >
                    {['Functional', 'UI', 'Performance', 'Security', 'Logic', 'Localization'].map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Module</label>
                <div className="relative">
                  <select 
                    value={formData.module}
                    onChange={(e) => setFormData({...formData, module: e.target.value as any})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 appearance-none cursor-pointer"
                  >
                    {['Admin Dashboard', 'Checkout', 'Attendee App', 'Check-In App', 'Core Engine'].map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Severity / Priority</label>
              <div className="grid grid-cols-4 gap-2">
                {(['P0-CRIT', 'P1-HIGH', 'P2-MED', 'P3-LOW'] as IssuePriority[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setFormData({...formData, priority: p})}
                    className={`py-2 text-[10px] font-heading font-bold rounded-lg border transition-all ${
                      formData.priority === p 
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)]' 
                        : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-700'
                    }`}
                  >
                    {p.split('-')[1]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Description</label>
              <textarea 
                required
                rows={5}
                placeholder="Explain the issue, impact, and actual vs expected results..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all font-sans resize-none"
              />
            </div>
          </div>

          {/* Right Column: Context & Metadata */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Detected Stage</label>
                <div className="relative">
                  <select 
                    value={formData.detectedStage}
                    onChange={(e) => setFormData({...formData, detectedStage: e.target.value as any})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 appearance-none cursor-pointer"
                  >
                    {['Dev', 'Staging', 'Prod'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500">Should Detect In</label>
                <div className="relative">
                  <select 
                    value={formData.expectedDetectionStage}
                    onChange={(e) => setFormData({...formData, expectedDetectionStage: e.target.value as any})}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 appearance-none cursor-pointer"
                  >
                    {['Development', 'DevTesting', 'Dev', 'Staging', 'Prod'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <Users size={12} /> Assignees
              </label>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl min-h-[100px] flex flex-wrap gap-2">
                {availableUsers.map(user => {
                  const isSelected = formData.assignees?.some(u => u.name === user.name);
                  return (
                    <button
                      key={user.name}
                      type="button"
                      onClick={() => toggleAssignee(user)}
                      className={`flex items-center gap-2 px-2 py-1 rounded-lg border transition-all ${
                        isSelected 
                          ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-400' 
                          : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full overflow-hidden border border-slate-800">
                        <img src={user.avatar} alt="" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[10px] font-medium">{user.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <LinkIcon size={12} /> Artifacts / External Link
              </label>
              <input 
                type="text"
                placeholder="Paste Sentry, Log, or PR link..."
                value={formData.artifactsLink}
                onChange={(e) => setFormData({...formData, artifactsLink: e.target.value})}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all font-mono"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-heading font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <Paperclip size={12} /> Attachments
              </label>
              <div className="border-2 border-dashed border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center gap-2 group hover:border-cyan-500/30 transition-all cursor-pointer">
                <Paperclip size={24} className="text-slate-600 group-hover:text-cyan-500 transition-colors" />
                <span className="text-[10px] text-slate-500 group-hover:text-slate-400 uppercase tracking-widest font-heading">Drag & drop or browse</span>
              </div>
            </div>
          </div>

          {/* Footer CTAs */}
          <div className="col-span-1 lg:col-span-2 flex items-center justify-between pt-6 border-t border-slate-800 mt-4">
            <button 
              type="button"
              onClick={onClose}
              className="px-8 py-3 border border-slate-800 rounded-xl text-xs font-heading font-bold uppercase text-slate-500 hover:text-slate-200 hover:bg-slate-800 transition-all"
            >
              Cancel
            </button>
            
            <div className="flex gap-1 relative">
              <button 
                type="submit"
                className="flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-8 py-3 rounded-l-xl text-xs font-heading font-bold uppercase transition-all shadow-lg active:scale-95"
              >
                <Send size={14} />
                <span>{pushToDiscord ? 'Create & Push to Discord' : 'Create Issue'}</span>
              </button>
              
              <div className="relative">
                <button 
                  type="button"
                  onClick={() => setIsCtaDropdownOpen(!isCtaDropdownOpen)}
                  className="bg-cyan-600 hover:bg-cyan-500 text-slate-950 px-3 py-3 rounded-r-xl border-l border-cyan-400/30 transition-all"
                >
                  <ChevronDown size={14} />
                </button>
                
                {isCtaDropdownOpen && (
                  <div className="absolute bottom-full right-0 mb-2 w-56 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-2">
                    <button
                      type="button"
                      onClick={() => { setPushToDiscord(true); setIsCtaDropdownOpen(false); }}
                      className={`w-full text-left px-4 py-3 text-[10px] font-heading font-bold uppercase flex items-center justify-between transition-colors ${pushToDiscord ? 'bg-cyan-500/10 text-cyan-400' : 'text-slate-400 hover:bg-slate-800'}`}
                    >
                      Create & Push to Discord
                      {pushToDiscord && <Activity size={12} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setPushToDiscord(false); setIsCtaDropdownOpen(false); }}
                      className={`w-full text-left px-4 py-3 text-[10px] font-heading font-bold uppercase flex items-center justify-between transition-colors ${!pushToDiscord ? 'bg-cyan-500/10 text-cyan-400' : 'text-slate-400 hover:bg-slate-800'}`}
                    >
                      Create Only
                      {!pushToDiscord && <Activity size={12} />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
