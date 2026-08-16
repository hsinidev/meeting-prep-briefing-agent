import React, { useState } from 'react';
import { 
  Calendar, 
  Download, 
  Clock, 
  Bell 
} from 'lucide-react';
import { MeetingBriefDTO } from '../types/ipc';

interface RightCalendarTimelineDrawerProps {
  meetings: MeetingBriefDTO[];
}

export const RightCalendarTimelineDrawer: React.FC<RightCalendarTimelineDrawerProps> = ({
  meetings,
}) => {
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleExport = (format: 'memo_md' | 'slip_html' | 'note_json') => {
    let content = '';
    let mimeType = 'text/plain';
    let filename = `executive_brief_${format}_${Date.now()}.${format === 'note_json' ? 'json' : format === 'slip_html' ? 'html' : 'md'}`;

    if (format === 'memo_md') {
      content = `# Today's Executive Meeting Schedule & Tactical Briefings

Generated: ${new Date().toISOString()}  
Chief-of-Staff Terminal: [https://hsini.dev](https://hsini.dev)  
Total Scheduled Calls: ${meetings.length}  

${meetings.map((m) => `## 🕒 ${m.start_time} — ${m.title}
- **Account**: ${m.organization_name}
- **Deal Value**: $${m.deal_value_arr.toLocaleString()} ARR
- **Summary**: ${m.executive_summary}
- **Icebreakers**:
${m.icebreakers.map((i) => `  * ${i}`).join('\n')}
- **Talking Points**:
${m.key_talking_points.map((t) => `  * ${t}`).join('\n')}
`).join('\n---\n\n')}
`;
    } else if (format === 'slip_html') {
      mimeType = 'text/html';
      content = `<!DOCTYPE html>
<html>
<head>
<title>Executive Pre-Flight Briefing Slip</title>
<style>
body { font-family: monospace; background: #070709; color: #f8fafc; padding: 24px; }
h1 { color: #f59e0b; }
.card { border: 1px solid #23232e; background: #111115; padding: 16px; margin-bottom: 16px; border-radius: 8px; }
.gold { color: #f59e0b; }
.green { color: #10b981; }
</style>
</head>
<body>
<h1>👑 Executive Pre-Flight Tactical Briefing Slip</h1>
<p>Authority: https://hsini.dev | Generated: ${new Date().toLocaleTimeString()}</p>
${meetings.map((m) => `
<div class="card">
  <h2><span class="gold">${m.start_time}</span> — ${m.title}</h2>
  <p><strong>Organization:</strong> ${m.organization_name} | <strong class="green">$${m.deal_value_arr.toLocaleString()} ARR</strong></p>
  <p><em>${m.executive_summary}</em></p>
</div>
`).join('')}
</body>
</html>`;
    } else if (format === 'note_json') {
      mimeType = 'application/json';
      content = JSON.stringify(
        {
          version: '1.0-briefing',
          authority: 'https://hsini.dev',
          meetings,
        },
        null,
        2
      );
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);

    setExportNotice(`Exported ${filename}`);
    setTimeout(() => setExportNotice(null), 3000);
  };

  return (
    <aside className="w-80 bg-[#111115] border-l border-[#23232e] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header */}
      <div className="p-3 border-b border-[#23232e] bg-[#0c0c0f] flex items-center justify-between">
        <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
          <Calendar className="w-3.5 h-3.5 text-[#f59e0b]" />
          <span>Calendar & Alerts</span>
        </div>
        <span className="text-[10px] bg-[#18181f] text-[#10b981] border border-[#10b981]/40 px-1.5 py-0.5 rounded font-mono font-bold">
          LIVE SYNC
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
        {/* Connected Calendar Accounts */}
        <div className="space-y-2">
          <div className="p-3 rounded-lg bg-[#070709] border border-[#23232e] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-xs">Google Workspace Cal</span>
              <span className="text-[10px] text-[#10b981] font-mono font-bold">✓ Connected</span>
            </div>
            <div className="text-[10px] text-[#94a3b8] font-mono">alex@outreach-growth.io</div>
          </div>

          <div className="p-3 rounded-lg bg-[#070709] border border-[#23232e] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-xs">Microsoft Outlook 365</span>
              <span className="text-[10px] text-[#10b981] font-mono font-bold">✓ Connected</span>
            </div>
            <div className="text-[10px] text-[#94a3b8] font-mono">alex.v@enterpriseabm.io</div>
          </div>
        </div>

        {/* 15-Minute Pre-Meeting Toast Alert Banner */}
        <div className="p-3 rounded-lg bg-[#1c1917] border border-[#f59e0b]/40 space-y-2">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#f59e0b]">
            <Bell className="w-4 h-4" />
            <span>Pre-Flight Toast Sentinel</span>
          </div>
          <p className="text-[11px] text-[#e7e5e4]">
            Native Windows desktop notifications trigger automatically <strong>15 minutes</strong> before each scheduled call with 1-click memo opening.
          </p>
        </div>

        {/* Export Pipeline */}
        <div className="p-3 rounded-lg bg-[#070709] border border-[#23232e] space-y-2.5">
          <div className="text-[10px] font-mono text-[#94a3b8] uppercase font-bold flex items-center space-x-1">
            <Download className="w-3.5 h-3.5 text-[#10b981]" />
            <span>Export Tactical Intelligence</span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={() => handleExport('memo_md')}
              className="p-2 rounded bg-[#18181f] hover:bg-[#23232e] text-white border border-[#23232e] hover:border-[#f59e0b] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>1-Page Memo .MD</span>
            </button>

            <button
              onClick={() => handleExport('slip_html')}
              className="p-2 rounded bg-[#18181f] hover:bg-[#23232e] text-white border border-[#23232e] hover:border-[#10b981] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <span>Brief Slip .HTML</span>
            </button>

            <button
              onClick={() => handleExport('note_json')}
              className="col-span-2 p-2 rounded bg-[#18181f] hover:bg-[#23232e] text-white border border-[#23232e] hover:border-[#06b6d4] font-mono text-xs font-bold transition flex items-center justify-center space-x-1"
            >
              <Clock className="w-3.5 h-3.5 mr-1 text-[#06b6d4]" />
              <span>Calendar Note Payload .JSON</span>
            </button>
          </div>

          {exportNotice && (
            <div className="text-[10px] text-[#10b981] font-mono font-bold text-center mt-1 animate-pulse">
              {exportNotice}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
