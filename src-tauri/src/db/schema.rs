pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS scheduled_meetings (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    meeting_type TEXT NOT NULL,
    start_time TEXT NOT NULL,
    minutes_until_start INTEGER DEFAULT 30,
    meeting_url TEXT,
    organization_name TEXT NOT NULL,
    deal_value_arr REAL DEFAULT 0.0,
    prep_status TEXT CHECK(prep_status IN ('ready', 'generating', 'pending_data')) DEFAULT 'ready',
    executive_summary TEXT NOT NULL,
    icebreakers TEXT NOT NULL,
    key_talking_points TEXT NOT NULL,
    attendees_intel TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_meetings_time ON scheduled_meetings(start_time);
"#;
