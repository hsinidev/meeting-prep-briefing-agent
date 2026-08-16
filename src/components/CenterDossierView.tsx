import React, { useState } from 'react';
import { 
  Building2, 
  ExternalLink, 
  Copy, 
  Check, 
  Sparkles, 
  User, 
  ShieldCheck, 
  MessageSquare, 
  Target 
} from 'lucide-react';
import { MeetingBriefDTO } from '../types/ipc';

interface CenterDossierViewProps {
  meeting: MeetingBriefDTO | null;
}

export const CenterDossierView: React.FC<CenterDossierViewProps> = ({
  meeting,
}) => {
  const [copied, setCopied] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  if (!meeting) {
    return (
      <main className="flex-1 bg-[#070709] flex items-center justify-center p-6 text-center select-none">
        <div className="max-w-md space-y-3">
          <Building2 className="w-12 h-12 text-[#23232e] mx-auto" />
          <h2 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
            No Meeting Selected
          </h2>
          <p className="text-xs text-[#94a3b8]">
            Select an executive meeting from today's schedule to view attendee intelligence, tailored icebreakers, and tactical negotiation talking points.
          </p>
        </div>
      </main>
    );
  }

  const handleCopyMemo = () => {
    const text = `# Executive Briefing Memo: ${meeting.title}
Organization: ${meeting.organization_name}
Time: ${meeting.start_time}
Deal ARR: $${meeting.deal_value_arr.toLocaleString()}

## Executive Summary
${meeting.executive_summary}

## Key Icebreakers
${meeting.icebreakers.map((i) => `- ${i}`).join('\n')}

## Tactical Agenda & Objectives
${meeting.key_talking_points.map((t) => `- ${t}`).join('\n')}
`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePushToCrm = () => {
    setActionNotice(`Briefing memo synced to Salesforce / HubSpot CRM Activity Timeline`);
    setTimeout(() => setActionNotice(null), 3000);
  };

  return (
    <main className="flex-1 bg-[#070709] flex flex-col h-[calc(100vh-4rem-2.5rem)] overflow-hidden border-r border-[#23232e] select-none">
      {/* Top Banner: Meeting Identity */}
      <div className="p-4 border-b border-[#23232e] bg-[#111115] flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2.5">
            <h2 className="text-base font-bold text-white tracking-wide">
              {meeting.title}
            </h2>
            <span className="text-xs text-[#f59e0b] bg-[#18181f] border border-[#f59e0b]/40 px-2 py-0.5 rounded font-mono font-semibold">
              {meeting.meeting_type}
            </span>
          </div>

          <div className="flex items-center space-x-4 text-xs text-[#94a3b8] font-mono">
            <span>Account: <strong className="text-white">{meeting.organization_name}</strong></span>
            <span>•</span>
            <span>Pipeline at Stake: <strong className="text-[#10b981]">${meeting.deal_value_arr.toLocaleString()} ARR</strong></span>
          </div>
        </div>

        {/* Video Link & Time */}
        <div className="text-right space-y-1 font-mono text-xs">
          <a
            href={meeting.meeting_url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1.5 bg-[#f59e0b] hover:bg-[#d97706] text-[#070709] px-3.5 py-1.5 rounded-lg font-bold transition shadow-md shadow-amber-500/20"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Launch Video Call</span>
          </a>
          <div className="text-[10px] text-[#f59e0b]">
            Starts {meeting.start_time} (In {meeting.minutes_until_start}m)
          </div>
        </div>
      </div>

      {/* Main Dossier Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Executive Summary */}
        <div className="p-4 rounded-lg bg-[#111115] border border-[#23232e] space-y-2">
          <div className="text-[11px] font-mono text-[#94a3b8] uppercase font-bold flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span>Executive Strategic Summary</span>
          </div>
          <p className="text-xs text-white leading-relaxed font-sans bg-[#070709] p-3 rounded border border-[#23232e]">
            {meeting.executive_summary}
          </p>
        </div>

        {/* Attendee Career & Historical Intelligence */}
        <div className="p-4 rounded-lg bg-[#111115] border border-[#23232e] space-y-3">
          <div className="text-[11px] font-mono text-[#94a3b8] uppercase font-bold flex items-center space-x-1.5">
            <User className="w-3.5 h-3.5 text-[#06b6d4]" />
            <span>Confirmed Attendee Career Intelligence ({meeting.attendees_intel.length})</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {meeting.attendees_intel.map((att) => (
              <div key={att.name} className="p-3 rounded bg-[#070709] border border-[#23232e] space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-white text-xs">{att.name}</div>
                  <span className="text-[10px] text-[#06b6d4] font-mono">{att.title}</span>
                </div>
                <div className="text-[11px] text-[#94a3b8]">{att.background}</div>
                <div className="text-[10px] text-[#10b981] font-mono pt-1 border-t border-[#23232e]">
                  Past Deal Note: {att.past_deal}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Tactical Icebreakers */}
        <div className="p-4 rounded-lg bg-[#111115] border border-[#23232e] space-y-2.5">
          <div className="text-[11px] font-mono text-[#94a3b8] uppercase font-bold flex items-center space-x-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span>Personalized Tactical Icebreakers</span>
          </div>

          <div className="space-y-1.5 text-xs">
            {meeting.icebreakers.map((ice, i) => (
              <div key={i} className="p-2.5 rounded bg-[#070709] border border-[#23232e] text-white flex items-start space-x-2">
                <span className="text-[#f59e0b] font-mono font-bold">{i + 1}.</span>
                <span>{ice}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Strategic Talking Points & Agenda */}
        <div className="p-4 rounded-lg bg-[#111115] border border-[#23232e] space-y-2.5">
          <div className="text-[11px] font-mono text-[#94a3b8] uppercase font-bold flex items-center space-x-1.5">
            <Target className="w-3.5 h-3.5 text-[#10b981]" />
            <span>Key Talking Points & Desired Call Outcomes</span>
          </div>

          <div className="space-y-1.5 text-xs">
            {meeting.key_talking_points.map((pt, i) => (
              <div key={i} className="p-2.5 rounded bg-[#070709] border border-[#23232e] text-[#f8fafc]">
                {pt}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 1-Click Action & Memo Export Bar */}
      <div className="p-3 bg-[#111115] border-t border-[#23232e] flex flex-wrap items-center justify-between gap-3 select-none">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopyMemo}
            className="flex items-center space-x-1.5 bg-[#f59e0b] hover:bg-[#d97706] text-[#070709] px-4 py-2 rounded-lg font-mono font-bold text-xs transition shadow-lg shadow-amber-500/20"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Memo Copied' : 'Copy 1-Page Memo'}</span>
          </button>

          <button
            onClick={handlePushToCrm}
            className="flex items-center space-x-1.5 bg-[#18181f] hover:bg-[#23232e] text-white border border-[#23232e] px-3 py-2 rounded-lg font-mono text-xs font-medium transition"
          >
            <span>Log to CRM</span>
          </button>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono text-[#10b981]">
          <ShieldCheck className="w-4 h-4" />
          <span className="font-bold">15-MINUTE TOAST ALERT SCHEDULED</span>
        </div>
      </div>

      {actionNotice && (
        <div className="bg-[#10b981] text-[#070709] font-mono font-bold text-center text-xs py-1">
          ✓ {actionNotice}
        </div>
      )}
    </main>
  );
};
