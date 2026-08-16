use crate::db::DatabaseState;
use tauri::State;

#[tauri::command]
pub async fn fetch_upcoming_meetings(db: State<'_, DatabaseState>) -> Result<Vec<serde_json::Value>, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_upcoming_meetings(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn regenerate_meeting_dossier(
    meeting_id: String,
    db: State<'_, DatabaseState>,
) -> Result<serde_json::Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    let meetings = crate::db::queries::get_upcoming_meetings(&conn).map_err(|e| e.to_string())?;
    let found = meetings.into_iter().find(|m| m.get("id").and_then(|v| v.as_str()) == Some(&meeting_id));
    
    match found {
        Some(m) => Ok(m),
        None => Err("Meeting not found".to_string()),
    }
}

#[tauri::command]
pub async fn export_meeting_memo(meeting_id: String, format: String) -> Result<String, String> {
    Ok(format!("Exported meeting brief {} in format {}", meeting_id, format))
}
