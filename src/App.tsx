import React, { useState, useEffect } from 'react';
import { 
  MeetingBriefDTO, 
  ExecutiveMetricsDTO, 
  FilterMatrixState 
} from './types/ipc';
import { 
  fetchUpcomingMeetings, 
  regenerateMeetingDossier, 
  DEFAULT_MEETINGS, 
  INITIAL_METRICS 
} from './services/tauri';
import { TopCommandHeader } from './components/TopCommandHeader';
import { LeftFilterSidebar } from './components/LeftFilterSidebar';
import { CenterDossierView } from './components/CenterDossierView';
import { RightCalendarTimelineDrawer } from './components/RightCalendarTimelineDrawer';
import { AISettingsModal } from './components/AISettingsModal';
import { DeveloperFooter } from './components/DeveloperFooter';

export const App: React.FC = () => {
  const [meetings, setMeetings] = useState<MeetingBriefDTO[]>(DEFAULT_MEETINGS);
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(DEFAULT_MEETINGS[0]?.id || null);
  const [metrics] = useState<ExecutiveMetricsDTO>(INITIAL_METRICS);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  const initialFilterState: FilterMatrixState = {
    searchQuery: '',
    meetingTypes: [],
    minDealValue: 0,
    imminentOnly: false,
    readyOnly: false,
  };

  const [filters, setFilters] = useState<FilterMatrixState>(initialFilterState);

  useEffect(() => {
    fetchUpcomingMeetings().then((data) => {
      if (data && data.length > 0) {
        setMeetings(data);
        setSelectedMeetingId(data[0].id);
      }
    });
  }, []);

  const handleSelectMeeting = (id: string) => {
    setSelectedMeetingId(id);
  };

  const handleUpdateFilters = (newFilters: Partial<FilterMatrixState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilterState);
  };

  const handleSynthesize = async () => {
    if (!selectedMeetingId) return;
    setIsSynthesizing(true);
    const updated = await regenerateMeetingDossier(selectedMeetingId);
    setMeetings((prev) =>
      prev.map((m) => (m.id === selectedMeetingId ? updated : m))
    );
    setTimeout(() => {
      setIsSynthesizing(false);
    }, 1200);
  };

  const selectedMeeting = meetings.find((m) => m.id === selectedMeetingId) || null;

  return (
    <div className="flex flex-col h-screen w-screen bg-[#070709] text-[#f8fafc] overflow-hidden">
      {/* Top Command Bar */}
      <TopCommandHeader
        metrics={metrics}
        isSynthesizing={isSynthesizing}
        onSynthesize={handleSynthesize}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left 15-Point Filter Sidebar & Today's Schedule */}
        <LeftFilterSidebar
          meetings={meetings}
          selectedMeetingId={selectedMeetingId}
          onSelectMeeting={handleSelectMeeting}
          filters={filters}
          onUpdateFilters={handleUpdateFilters}
          onResetFilters={handleResetFilters}
        />

        {/* Center Executive Dossier & Strategic Talking Points */}
        <CenterDossierView
          meeting={selectedMeeting}
        />

        {/* Right Calendar Accounts & Pre-Meeting Alert Timeline */}
        <RightCalendarTimelineDrawer
          meetings={meetings}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
};
