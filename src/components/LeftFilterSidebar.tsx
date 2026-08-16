import React from 'react';
import { 
  Filter, 
  Search, 
  RotateCcw, 
  Calendar, 
  Building2, 
  Clock 
} from 'lucide-react';
import { 
  FilterMatrixState, 
  MeetingBriefDTO 
} from '../types/ipc';

interface LeftFilterSidebarProps {
  meetings: MeetingBriefDTO[];
  selectedMeetingId: string | null;
  onSelectMeeting: (id: string) => void;
  filters: FilterMatrixState;
  onUpdateFilters: (newFilters: Partial<FilterMatrixState>) => void;
  onResetFilters: () => void;
}

export const LeftFilterSidebar: React.FC<LeftFilterSidebarProps> = ({
  meetings,
  selectedMeetingId,
  onSelectMeeting,
  filters,
  onUpdateFilters,
  onResetFilters,
}) => {
  const toggleMeetingType = (mt: string) => {
    const next = filters.meetingTypes.includes(mt)
      ? filters.meetingTypes.filter((t) => t !== mt)
      : [...filters.meetingTypes, mt];
    onUpdateFilters({ meetingTypes: next });
  };

  const filteredMeetings = meetings.filter((m) => {
    if (filters.meetingTypes.length > 0 && !filters.meetingTypes.includes(m.meeting_type)) return false;
    if (m.deal_value_arr < filters.minDealValue) return false;
    if (filters.imminentOnly && m.minutes_until_start > 120) return false;
    if (filters.readyOnly && m.prep_status !== 'ready') return false;

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const match =
        m.title.toLowerCase().includes(q) ||
        m.organization_name.toLowerCase().includes(q) ||
        m.executive_summary.toLowerCase().includes(q) ||
        m.attendees_intel.some((a) => a.name.toLowerCase().includes(q) || a.title.toLowerCase().includes(q));
      if (!match) return false;
    }

    return true;
  });

  return (
    <aside className="w-84 bg-[#111115] border-r border-[#23232e] flex flex-col h-[calc(100vh-4rem-2.5rem)] select-none">
      {/* Header & Search */}
      <div className="p-3 border-b border-[#23232e] bg-[#0c0c0f] space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-white uppercase font-mono tracking-wider">
            <Filter className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span>15-Point Schedule Matrix</span>
          </div>
          <button
            onClick={onResetFilters}
            className="text-[11px] text-[#94a3b8] hover:text-[#f59e0b] flex items-center space-x-1 transition"
            title="Reset schedule matrix filters"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Search Field */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#94a3b8] absolute left-2.5 top-2.5" />
          <input
            type="text"
            placeholder="Search Account, Attendee, Deal..."
            value={filters.searchQuery}
            onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
            className="w-full bg-[#18181f] text-xs text-white placeholder-[#94a3b8] pl-8 pr-2.5 py-1.5 rounded border border-[#23232e] focus:outline-none focus:border-[#f59e0b]"
          />
        </div>
      </div>

      {/* Filter Controls */}
      <div className="p-3 border-b border-[#23232e] bg-[#0e0e12] space-y-3 text-[11px] overflow-y-auto max-h-48">
        {/* Meeting Type */}
        <div>
          <div className="text-[10px] text-[#94a3b8] font-mono uppercase font-bold mb-1.5">
            Meeting Classification
          </div>
          <div className="flex flex-wrap gap-1">
            {(['Sales Demo', 'Technical Architecture', 'Board / Investor'] as const).map((mt) => {
              const active = filters.meetingTypes.includes(mt);
              return (
                <button
                  key={mt}
                  onClick={() => toggleMeetingType(mt)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition border ${
                    active
                      ? 'bg-[#f59e0b]/30 text-[#f59e0b] border-[#f59e0b]'
                      : 'bg-[#18181f] text-[#94a3b8] border-[#23232e] hover:border-[#94a3b8]'
                  }`}
                >
                  {mt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Imminent / Ready Toggles */}
        <div className="space-y-1.5 pt-1">
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.imminentOnly}
              onChange={(e) => onUpdateFilters({ imminentOnly: e.target.checked })}
              className="rounded bg-[#18181f] border-[#23232e] text-[#f59e0b] focus:ring-0"
            />
            <span className="text-[10px] text-[#f59e0b] font-mono font-bold">⚡ Imminent Calls Only (&lt; 2h)</span>
          </label>
        </div>
      </div>

      {/* Schedule Queue */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        <div className="flex items-center justify-between px-1 text-[10px] text-[#94a3b8] font-mono uppercase font-bold">
          <span>Today's Executive Schedule ({filteredMeetings.length})</span>
          <span className="flex items-center space-x-1 text-[#f59e0b]">
            <Clock className="w-3 h-3" />
            <span>CalDAV Active</span>
          </span>
        </div>

        {filteredMeetings.length === 0 ? (
          <div className="p-6 text-center text-[#94a3b8] text-xs">
            <Calendar className="w-8 h-8 mx-auto text-[#23232e] mb-2" />
            <p>No meetings match current schedule filter.</p>
          </div>
        ) : (
          filteredMeetings.map((mtg) => {
            const isSelected = mtg.id === selectedMeetingId;

            return (
              <div
                key={mtg.id}
                onClick={() => onSelectMeeting(mtg.id)}
                className={`p-3 rounded-lg border transition cursor-pointer relative ${
                  isSelected
                    ? 'bg-[#1e1e26] border-[#f59e0b] shadow-md shadow-amber-500/10'
                    : 'bg-[#141419] border-[#23232e] hover:border-[#383848]'
                }`}
              >
                {/* Time & Status */}
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-1 text-xs font-mono font-bold text-[#f59e0b]">
                    <Clock className="w-3 h-3" />
                    <span>{mtg.start_time}</span>
                  </div>
                  <span className="bg-emerald-950/60 text-[#10b981] border border-[#10b981]/50 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold">
                    🟢 Ready
                  </span>
                </div>

                {/* Meeting Title */}
                <div className="text-xs font-bold text-white tracking-wide line-clamp-1 mb-1">
                  {mtg.title}
                </div>

                {/* Org & Deal ARR */}
                <div className="text-[11px] text-[#94a3b8] flex items-center justify-between pt-1.5 border-t border-[#23232e]/60 font-mono">
                  <span className="flex items-center space-x-1 truncate">
                    <Building2 className="w-3 h-3 text-[#f59e0b]" />
                    <span className="text-[#f8fafc]">{mtg.organization_name}</span>
                  </span>
                  <span className="text-[#10b981] font-bold">
                    ${(mtg.deal_value_arr / 1000).toFixed(0)}k ARR
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
