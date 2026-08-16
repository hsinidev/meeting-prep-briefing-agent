import React from 'react';
import { 
  Briefcase, 
  Clock, 
  ShieldCheck, 
  DollarSign, 
  Settings, 
  Sparkles 
} from 'lucide-react';
import { ExecutiveMetricsDTO } from '../types/ipc';

interface TopCommandHeaderProps {
  metrics: ExecutiveMetricsDTO;
  isSynthesizing: boolean;
  onSynthesize: () => void;
  onOpenAISettings: () => void;
}

export const TopCommandHeader: React.FC<TopCommandHeaderProps> = ({
  metrics,
  isSynthesizing,
  onSynthesize,
  onOpenAISettings,
}) => {
  return (
    <header className="h-16 bg-[#111115] border-b border-[#23232e] px-4 flex items-center justify-between select-none relative z-20">
      {/* Brand & Chief-of-Staff Identity */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-lg bg-[#070709] border border-[#f59e0b] flex items-center justify-center shadow-lg shadow-amber-500/10">
          <Briefcase className="w-5 h-5 text-[#f59e0b]" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
              Monochrome Executive
            </h1>
            <span className="text-[10px] bg-[#18181f] text-[#f59e0b] border border-[#f59e0b]/40 px-1.5 py-0.5 rounded font-mono font-semibold">
              BRIEF-13
            </span>
          </div>
          <p className="text-[11px] text-[#94a3b8] flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
            <span>Tactical Meeting Intelligence & AI Dossier Synthesis</span>
          </p>
        </div>
      </div>

      {/* Real-Time Executive Metrics */}
      <div className="hidden lg:flex items-center space-x-6">
        <div className="flex items-center space-x-2.5 bg-[#070709] px-3 py-1.5 rounded-lg border border-[#23232e]">
          <Briefcase className="w-4 h-4 text-[#f59e0b]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Today's Schedule</div>
            <div className="text-xs font-bold text-white font-mono">{metrics.meetings_today} Executive Calls</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#070709] px-3 py-1.5 rounded-lg border border-[#23232e]">
          <Clock className="w-4 h-4 text-[#f59e0b]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Next Briefing</div>
            <div className="text-xs font-bold text-[#f59e0b] font-mono">In {metrics.next_meeting_in_mins} mins</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#070709] px-3 py-1.5 rounded-lg border border-[#23232e]">
          <ShieldCheck className="w-4 h-4 text-[#10b981]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Prep Readiness</div>
            <div className="text-xs font-bold text-[#10b981] font-mono">{metrics.prep_readiness_pct}% Synthesized</div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5 bg-[#070709] px-3 py-1.5 rounded-lg border border-[#23232e]">
          <DollarSign className="w-4 h-4 text-[#10b981]" />
          <div>
            <div className="text-[10px] text-[#94a3b8] uppercase font-mono font-bold">Pipeline at Stake</div>
            <div className="text-xs font-bold text-white font-mono">${(metrics.total_pipeline_arr / 1000).toFixed(0)}k ARR</div>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-2.5">
        <button
          onClick={onSynthesize}
          disabled={isSynthesizing}
          className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition shadow-md ${
            isSynthesizing
              ? 'bg-[#18181f] text-[#94a3b8] cursor-not-allowed'
              : 'bg-[#f59e0b] hover:bg-[#d97706] text-[#070709] shadow-amber-500/20'
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${isSynthesizing ? 'animate-spin' : ''}`} />
          <span>{isSynthesizing ? 'Synthesizing...' : 'Re-Synthesize Dossier'}</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-1.5 bg-[#18181f] hover:bg-[#23232e] text-[#94a3b8] hover:text-white border border-[#23232e] rounded-lg transition shadow-sm"
          title="Configure Intelligence AI Models"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
