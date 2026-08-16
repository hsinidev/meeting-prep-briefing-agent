# Monochrome Executive — Tactical Meeting Intelligence & Briefing Agent

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-13-amber?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Engine](https://img.shields.io/badge/Rust-ICS%20%26%20CalDAV%20Core-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![Preparedness](https://img.shields.io/badge/Readiness-100%25%20Tactical%20Prep-gold?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production%20Ready-green?style=for-the-badge)

**Automated Executive Dossiers, Attendee Career Intelligence, AI Strategic Icebreakers, and 15-Minute Pre-Meeting Toast Alerts.**

[Live Documentation](https://hsini.dev) • [Architecture Spec](./SPEC.md) • [Report Issue](https://github.com/hsinidev/50-exe-projects/issues)

</div>

---

## ⚡ Overview

**Monochrome Executive (`13-meeting-prep-briefing-agent`)** is an enterprise-grade tactical intelligence workstation engineered for Executives, Sales Directors, and Account Managers. Powered by **Tauri v2**, an embedded **Rust Local Calendar Core (:8095)**, **SQLite WAL meeting vault**, and a **React 19 Monochrome Slate Cockpit**, it automatically ingests upcoming calendar events, cross-references attendees against CRM deal histories and professional backgrounds, generates 1-page tactical briefing memos with icebreakers, and triggers native Windows notifications 15 minutes before every meeting.

---

## 🎨 Visual Identity: "Monochrome Executive"

- **Void Slate Canvas (`#070709`)**: Deep charcoal matte foundation for zero-distraction executive workflow.
- **Graphite Card (`#111115` / `#18181f`)**: Elevated containers for meeting schedule streams and briefing memos.
- **Tactical Gold (`#f59e0b`)**: Primary executive accents, countdown badges, and briefing highlights.
- **High-Signal Emerald (`#10b981`)**: Confirmed attendee tags, pipeline ARR numbers, and 100% readiness status.
- **Objection Rose (`#f43f5e`)**: Competitive threat alerts and deal risk indicators.
- **Synthesis Cyan (`#06b6d4`)**: AI-generated career paths and education badges.

---


---

## 📸 Application Showcase

![Monochrome Executive — Tactical Meeting Intelligence & Briefing Agent](./13png.png)

---

## 🌟 Key Capabilities & Highlights

- 👑 **Automated Executive Dossier Synthesis**: Assembles comprehensive 1-page pre-flight memos with company background, past deal history, and strategic objectives.
- 💬 **Tailored Tactical Icebreakers**: Generates high-conversion, personalized conversation starters based on funding announcements, past career landmarks, and technical benchmarks.
- 🎛️ **15-Point Granular Schedule Matrix**: Filter by meeting category (`Sales Demo`, `Technical Architecture`, `Board / Investor`), minimum deal ARR, and imminent window (< 2h).
- ⏰ **15-Minute Native Alert Sentinel**: Schedules automated native Windows desktop toast notifications exactly 15 minutes before call start with 1-click memo access.
- 🧠 **Multi-Model Intelligence AI**: Background research and objection counter-tactic generation powered by Gemini 1.5 Pro, GPT-4o, Claude 3.5 Sonnet, and air-gapped local Ollama (`deepseek-r1`).
- 📊 **Multi-Format Briefing Exporters**: 1-click export to 1-Page Memo Markdown (`.md`), Pre-Flight Briefing Slip (`.html`/`.pdf`), and Structured Calendar Note JSON (`.json`).
- 📦 **100% Offline Standalone Windows Executable**: Zero cloud reliance with embedded SQLite WAL database.

---

## 🏗️ Architecture & Pipeline

```mermaid
graph TD
    A["Calendar Events (Google Cal / Outlook / ICS)"] --> B["Rust Background Calendar Sync (:8095)"]
    B --> C["Attendee Email & Domain Extractor"]
    C --> D["Local CRM & Past Meeting Note Matcher"]
    
    D --> E["Universal AI Synthesis Engine (Gemini / GPT-4o / Claude)"]
    E --> F["1-Page Executive Dossier (Career Path, Icebreakers, Key Objectives)"]
    
    F --> G["Embedded SQLite WAL Database (meeting_intelligence.db)"]
    G --> H["Tauri v2 IPC Stream -> React 19 Monochrome Cockpit"]
    H --> I["15-Minute Pre-Meeting Native Toast Alert & 1-Click PDF Memo"]
```

---

## 🗄️ Database Schema & Storage Protocol

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `scheduled_meetings` | Calendar events, durations, organizations, deal values, and prep statuses | `idx_meetings_time` |
| `meeting_attendees` | Attendee names, titles, companies, past experiences, and RSVP statuses | Primary Key |
| `meeting_dossiers` | AI synthesized executive summaries, icebreakers, and tactical agendas | Primary Key |

---

## 📦 Dual-Distribution Directory Structure

```
apps/13-meeting-prep-briefing-agent/dist/
├── desktop/
│   └── 13-meeting-prep-briefing-agent.exe  # Standalone Offline Windows Binary
└── web/
    ├── index.html                          # Production SPA entrypoint
    ├── profile.png                         # Developer Avatar Asset
    └── assets/                             # Optimized JS/CSS bundles
```

---

## 🛠️ Getting Started

### 1. Run in Development Mode
```bash
# Start frontend dev server
pnpm dev

# Run native desktop app via Tauri
pnpm tauri dev
```

### 2. Build Standalone Offline Executable
```bash
pnpm tauri build --no-bundle
```

---

## 👨‍💻 Author & Lead Architect

**HSINI MOHAMED**  
*Lead Systems Architect & Full-Stack Developer*

- 🌐 **Master Portfolio**: [https://hsini.dev](https://hsini.dev)
- 🐙 **GitHub**: [@hsinidev](https://github.com/hsinidev)
- 💼 **LinkedIn**: [in/hsinidev](https://linkedin.com/in/hsinidev/)
- 🐦 **Twitter / X**: [@hsini_dev](https://twitter.com/hsini_dev)
- 📬 **Direct Contact**: [contact@hsini.dev](mailto:contact@hsini.dev)

---

## 📄 License
This project is licensed under the **MIT License**.
