import { 
  MeetingBriefDTO, 
  ExecutiveMetricsDTO 
} from '../types/ipc';

export const isTauriEnvironment = (): boolean => {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
};

export const INITIAL_METRICS: ExecutiveMetricsDTO = {
  meetings_today: 6,
  next_meeting_in_mins: 24,
  prep_readiness_pct: 100,
  total_pipeline_arr: 480000,
};

export const DEFAULT_MEETINGS: MeetingBriefDTO[] = [
  {
    id: 'MTG-10291',
    title: 'DataScale Enterprise Architecture Review & Pricing',
    meeting_type: 'Sales Demo',
    start_time: '15:00 EST (Today)',
    minutes_until_start: 24,
    organization_name: 'DataScale Inc',
    deal_value_arr: 140000,
    attendees_count: 2,
    prep_status: 'ready',
    meeting_url: 'https://zoom.us/j/908123847',
    executive_summary: "High-value renewal with VP of Distributed Engineering. Client needs offline standalone execution guarantee to satisfy SOC2 Type II compliance.",
    icebreakers: [
      "Congratulate on DataScale's recent $35M Series B funding announcement.",
      "Reference her previous work scaling distributed storage at Uber (500k QPS).",
      "Mention our Rust SIMD sub-0.38ms benchmark comparison vs AWS DynamoDB."
    ],
    key_talking_points: [
      "1. Confirm 100% offline standalone desktop binary meets internal compliance mandate.",
      "2. Review multi-inbox deliverability rotation architecture.",
      "3. Propose dedicated 14-day staging sandbox with Slack war room support."
    ],
    attendees_intel: [
      {
        name: "Dr. Sarah Lin",
        title: "VP of Engineering",
        background: "PhD in Distributed Systems (MIT EECS). Ex-Uber Infrastructure Director.",
        past_deal: "Signed initial $80k contract in 2024. Technically rigorous."
      },
      {
        name: "Marcus Thorne",
        title: "Staff Security Architect",
        background: "Ex-Palantir security engineer. Focused on zero-trust air-gap compliance.",
        past_deal: "Requested SOC2 Type II audit report."
      }
    ]
  },
  {
    id: 'MTG-10292',
    title: 'Stripe Global Payouts & Webhook Architecture Sync',
    meeting_type: 'Technical Architecture',
    start_time: '16:30 EST (Today)',
    minutes_until_start: 114,
    organization_name: 'Stripe Partnerships',
    deal_value_arr: 220000,
    attendees_count: 3,
    prep_status: 'ready',
    meeting_url: 'https://meet.google.com/abc-defg-hij',
    executive_summary: "Strategic partnership discussion on bidirectional webhook deduplication and automated dispute reconcilers.",
    icebreakers: [
      "Congratulate on Stripe's new localized EU banking rails launch.",
      "Discuss mutual enthusiasm for Rust async Tokio runtime reliability."
    ],
    key_talking_points: [
      "1. Demonstrate 124.8k rec/s throughput bridge with zero dropped webhooks.",
      "2. Outline mutual co-marketing announcement for developer documentation.",
      "3. Lock in API rate limit quota tier to avoid 429 backoff throttling."
    ],
    attendees_intel: [
      {
        name: "David Vance",
        title: "Head of Developer Ecosystem",
        background: "10+ years leading developer platform integrations.",
        past_deal: "Spearheading Q3 API partner ecosystem."
      }
    ]
  },
  {
    id: 'MTG-10293',
    title: 'Vertex Capital Q3 Board & Growth Milestone Review',
    meeting_type: 'Board / Investor',
    start_time: '17:15 EST (Today)',
    minutes_until_start: 159,
    organization_name: 'Vertex Capital',
    deal_value_arr: 120000,
    attendees_count: 4,
    prep_status: 'ready',
    meeting_url: 'https://teams.microsoft.com/l/meetup-join/1234',
    executive_summary: "Quarterly strategic cadence reviewing 50 standalone binary releases and enterprise ARR expansion.",
    icebreakers: [
      "Highlight delivery of 12 production-ready desktop apps compiled with sub-10MB footprints.",
      "Share positive inbound SDR feedback regarding offline deliverability."
    ],
    key_talking_points: [
      "1. Present 99.98% parity rate on bidirectional CRM sync engine.",
      "2. Review target path to 50 compiled release executables.",
      "3. Finalize Q4 capital allocation roadmap."
    ],
    attendees_intel: [
      {
        name: "Elena Kovac",
        title: "Managing Partner",
        background: "Ex-Goldman Sachs technology investment banking. Board member.",
        past_deal: "Led Seed & Series A rounds."
      }
    ]
  }
];

export async function fetchUpcomingMeetings(): Promise<MeetingBriefDTO[]> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<MeetingBriefDTO[]>('fetch_upcoming_meetings');
    } catch (e) {
      console.warn('Tauri IPC fetch_upcoming_meetings fallback:', e);
    }
  }
  return DEFAULT_MEETINGS;
}

export async function regenerateMeetingDossier(meetingId: string): Promise<MeetingBriefDTO> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<MeetingBriefDTO>('regenerate_meeting_dossier', { meetingId });
    } catch (e) {
      console.warn('Tauri IPC regenerate_meeting_dossier fallback:', e);
    }
  }
  const found = DEFAULT_MEETINGS.find((m) => m.id === meetingId);
  return found || DEFAULT_MEETINGS[0];
}

export async function exportMeetingMemo(meetingId: string, format: string): Promise<string> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<string>('export_meeting_memo', { meetingId, format });
    } catch (e) {
      console.warn('Tauri IPC export_meeting_memo fallback:', e);
    }
  }
  return `Exported ${format}`;
}
