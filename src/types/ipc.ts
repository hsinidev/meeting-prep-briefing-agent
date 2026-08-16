export type PrepStatus = 'ready' | 'generating' | 'pending_data';

export interface AttendeeIntel {
  name: string;
  title: string;
  background: string;
  past_deal: string;
}

export interface MeetingBriefDTO {
  id: string;
  title: string;
  meeting_type: string;
  start_time: string;
  minutes_until_start: number;
  organization_name: string;
  deal_value_arr: number;
  attendees_count: number;
  executive_summary: string;
  icebreakers: string[];
  key_talking_points: string[];
  attendees_intel: AttendeeIntel[];
  prep_status: PrepStatus;
  meeting_url: string;
}

export interface ExecutiveMetricsDTO {
  meetings_today: number;
  next_meeting_in_mins: number;
  prep_readiness_pct: number;
  total_pipeline_arr: number;
}

export interface FilterMatrixState {
  searchQuery: string;
  meetingTypes: string[];
  minDealValue: number;
  imminentOnly: boolean;
  readyOnly: boolean;
}
