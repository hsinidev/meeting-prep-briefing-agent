use rusqlite::{params, Connection, Result};

pub fn seed_initial_meetings(conn: &Connection) -> Result<()> {
    let mtg_count: i64 = conn.query_row("SELECT COUNT(*) FROM scheduled_meetings", [], |row| row.get(0))?;
    if mtg_count == 0 {
        conn.execute(
            "INSERT INTO scheduled_meetings (id, title, meeting_type, start_time, minutes_until_start, meeting_url, organization_name, deal_value_arr, prep_status, executive_summary, icebreakers, key_talking_points, attendees_intel) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)",
            params![
                "MTG-10291",
                "DataScale Enterprise Architecture Review & Pricing",
                "Sales Demo",
                "15:00 EST (Today)",
                24,
                "https://zoom.us/j/908123847",
                "DataScale Inc",
                140000.0,
                "ready",
                "High-value renewal with VP of Distributed Engineering. Client needs offline standalone execution guarantee to satisfy SOC2 Type II compliance.",
                r#"["Congratulate on DataScale's recent $35M Series B funding announcement.", "Reference her previous work scaling distributed storage at Uber (500k QPS).", "Mention our Rust SIMD sub-0.38ms benchmark comparison vs AWS DynamoDB."]"#,
                r#"["1. Confirm 100% offline standalone desktop binary meets internal compliance mandate.", "2. Review multi-inbox deliverability rotation architecture.", "3. Propose dedicated 14-day staging sandbox with Slack war room support."]"#,
                r#"[{"name":"Dr. Sarah Lin","title":"VP of Engineering","background":"PhD in Distributed Systems (MIT EECS). Ex-Uber Infrastructure Director.","past_deal":"Signed initial $80k contract in 2024. Technically rigorous."},{"name":"Marcus Thorne","title":"Staff Security Architect","background":"Ex-Palantir security engineer. Focused on zero-trust air-gap compliance.","past_deal":"Requested SOC2 Type II audit report."}]"#
            ],
        )?;

        conn.execute(
            "INSERT INTO scheduled_meetings (id, title, meeting_type, start_time, minutes_until_start, meeting_url, organization_name, deal_value_arr, prep_status, executive_summary, icebreakers, key_talking_points, attendees_intel) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)",
            params![
                "MTG-10292",
                "Stripe Global Payouts & Webhook Architecture Sync",
                "Technical Architecture",
                "16:30 EST (Today)",
                114,
                "https://meet.google.com/abc-defg-hij",
                "Stripe Partnerships",
                220000.0,
                "ready",
                "Strategic partnership discussion on bidirectional webhook deduplication and automated dispute reconcilers.",
                r#"["Congratulate on Stripe's new localized EU banking rails launch.", "Discuss mutual enthusiasm for Rust async Tokio runtime reliability."]"#,
                r#"["1. Demonstrate 124.8k rec/s throughput bridge with zero dropped webhooks.", "2. Outline mutual co-marketing announcement for developer documentation.", "3. Lock in API rate limit quota tier to avoid 429 backoff throttling."]"#,
                r#"[{"name":"David Vance","title":"Head of Developer Ecosystem","background":"10+ years leading developer platform integrations.","past_deal":"Spearheading Q3 API partner ecosystem."}]"#
            ],
        )?;

        conn.execute(
            "INSERT INTO scheduled_meetings (id, title, meeting_type, start_time, minutes_until_start, meeting_url, organization_name, deal_value_arr, prep_status, executive_summary, icebreakers, key_talking_points, attendees_intel) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)",
            params![
                "MTG-10293",
                "Vertex Capital Q3 Board & Growth Milestone Review",
                "Board / Investor",
                "17:15 EST (Today)",
                159,
                "https://teams.microsoft.com/l/meetup-join/1234",
                "Vertex Capital",
                120000.0,
                "ready",
                "Quarterly strategic cadence reviewing 50 standalone binary releases and enterprise ARR expansion.",
                r#"["Highlight delivery of 12 production-ready desktop apps compiled with sub-10MB footprints.", "Share positive inbound SDR feedback regarding offline deliverability."]"#,
                r#"["1. Present 99.98% parity rate on bidirectional CRM sync engine.", "2. Review target path to 50 compiled release executables.", "3. Finalize Q4 capital allocation roadmap."]"#,
                r#"[{"name":"Elena Kovac","title":"Managing Partner","background":"Ex-Goldman Sachs technology investment banking. Board member.","past_deal":"Led Seed & Series A rounds."}]"#
            ],
        )?;
    }

    Ok(())
}
