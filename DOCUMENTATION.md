# Comprehensive User Guide & Technical Manual: Meeting Prep & Briefing Agent (`Monochrome Executive`)

Welcome to the comprehensive documentation manual for **Monochrome Executive** (Tactical Meeting Intelligence, Attendee Career Dossiers, AI Strategic Icebreakers, and 15-Minute Pre-Meeting Toast Alerts Workstation).

---

## 1. Executive Overview & Problem Solved

Executives and sales leaders enter multiple back-to-back meetings daily without sufficient time to research attendee backgrounds, previous company interactions, open support tickets, or relevant mutual connections.

**Monochrome Executive** provides instantaneous briefing dossiers by:
1. **Calendar Ingestion & Participant Extraction**: Connects to Google Calendar, Outlook, and iCal to automatically detect upcoming meeting participants.
2. **Attendee Career & Company Enrichment**: Aggregates LinkedIn summaries, company funding news, tech stack choices, and recent executive tweets into a 1-page dossier.
3. **Strategic Icebreakers & Talking Points**: Synthesizes 3 customized conversation starters and strategic landmines to avoid.
4. **15-Minute Pre-Meeting Toast Alerts**: Pops up a native Windows notification with the executive summary 15 minutes before the meeting begins.

---

## 2. System Architecture & Briefing Pipeline

```mermaid
graph TD
    A["Calendar Sync (Google / Outlook / iCal)"] --> B["Participant Extraction & Email Parsing"]
    B --> C["Local CRM & News Aggregator Engine"]
    C --> D["AI Executive Briefing Synthesizer"]
    D --> E["Briefing Repository (SQLite WAL)"]
    E --> F["React 19 Tri-Zone Briefing Canvas"]
    E --> G["Native Windows Toast Notification Daemon (15m Pre-Call)"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  MONOCHROME EXECUTIVE v2.0  [🟢 Calendar Synced] [📅 Today's Meetings: 5] [⏱️ Next: in 14 mins] |
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: SCHEDULE    |  ZONE 2: ATTENDEE INTELLIGENCE DOSSIER|  ZONE 3: STRATEGIC TALKING PTS  |
|                      |                                       |                                 |
|  📅 [Today's Calls]  |  Meeting: "Partnership Sync - Stripe" |  [Recommended Icebreakers]      |
|  • 10:00 AM (Next)   |  Attendees:                           |  1. "Congratulate John on their |
|    "Stripe Partner"  |  • John Collison (Co-Founder & Pres)  |     recent EU expansion."       |
|  • 01:30 PM          |  • Claire Hughes (Head of FinTech)    |  2. "Mention common background  |
|    "Board Review Q3" |                                       |     in distributed systems."    |
|  • 04:00 PM          |  Company Context:                     |                                 |
|    "Candidate Final" |  • Stripe just announced Agent Toolkit|  [Landmines to Avoid]           |
|                      |  • Open Ticket: #8921 (Resolved)      |  ⚠️ Do not debate Q1 take-rate  |
|  [⚡ Sync Calendar]  |                                       |                                 |
|  [➕ Quick Meeting]  |  [ View Full LinkedIn Dossiers ]      |  [ 1-Click Export One-Pager ]   |
+----------------------+---------------------------------------+---------------------------------+
```

---

## 4. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS calendar_events (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    start_time DATETIME NOT NULL,
    end_time DATETIME NOT NULL,
    organizer_email TEXT,
    meeting_link TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS attendee_dossiers (
    id TEXT PRIMARY KEY,
    event_id TEXT NOT NULL REFERENCES calendar_events(id),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    job_title TEXT,
    company_name TEXT,
    linkedin_summary TEXT,
    icebreakers_json TEXT,
    talking_points_json TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `get_upcoming_meetings` | `{ date: String }` | `Vec<CalendarEvent>` |
| `generate_meeting_dossier` | `{ event_id: String }` | `MeetingDossierPayload` |
| `schedule_pre_meeting_alert`| `{ event_id: String, lead_time_mins: u32 }` | `Result<(), String>` |
