use rusqlite::{Connection, Result};
use serde_json::Value;

pub fn get_upcoming_meetings(conn: &Connection) -> Result<Vec<Value>> {
    let mut stmt = conn.prepare(
        "SELECT id, title, meeting_type, start_time, minutes_until_start, meeting_url, organization_name, deal_value_arr, prep_status, executive_summary, icebreakers, key_talking_points, attendees_intel FROM scheduled_meetings ORDER BY minutes_until_start ASC"
    )?;

    let rows = stmt.query_map([], |row| {
        let id: String = row.get(0)?;
        let title: String = row.get(1)?;
        let mtype: String = row.get(2)?;
        let stime: String = row.get(3)?;
        let mins: i64 = row.get(4)?;
        let url: Option<String> = row.get(5)?;
        let org: String = row.get(6)?;
        let arr: f64 = row.get(7)?;
        let status: String = row.get(8)?;
        let summary: String = row.get(9)?;
        let ice_str: String = row.get(10)?;
        let talk_str: String = row.get(11)?;
        let att_str: String = row.get(12)?;

        let icebreakers: Value = serde_json::from_str(&ice_str).unwrap_or(serde_json::json!([]));
        let talking_points: Value = serde_json::from_str(&talk_str).unwrap_or(serde_json::json!([]));
        let attendees_intel: Value = serde_json::from_str(&att_str).unwrap_or(serde_json::json!([]));

        Ok(serde_json::json!({
            "id": id,
            "title": title,
            "meeting_type": mtype,
            "start_time": stime,
            "minutes_until_start": mins,
            "meeting_url": url.unwrap_or_else(|| "https://zoom.us".to_string()),
            "organization_name": org,
            "deal_value_arr": arr,
            "attendees_count": attendees_intel.as_array().map(|a| a.len()).unwrap_or(2),
            "prep_status": status,
            "executive_summary": summary,
            "icebreakers": icebreakers,
            "key_talking_points": talking_points,
            "attendees_intel": attendees_intel
        }))
    })?;

    let mut result = Vec::new();
    for r in rows {
        if let Ok(val) = r {
            result.push(val);
        }
    }
    Ok(result)
}
