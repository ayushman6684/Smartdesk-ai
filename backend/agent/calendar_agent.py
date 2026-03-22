from google.adk.agents import Agent
from google.adk.tools import FunctionTool
from auth.google_oauth import get_google_service
from datetime import datetime, timezone


def list_upcoming_events(max_results: int = 5) -> dict:
    """List upcoming Google Calendar events."""
    service = get_google_service("calendar", "v3")
    now = datetime.now(timezone.utc).isoformat()
    events_result = service.events().list(
        calendarId="primary",
        timeMin=now,
        maxResults=max_results,
        singleEvents=True,
        orderBy="startTime",
    ).execute()
    events = events_result.get("items", [])
    return {
        "events": [
            {
                "id": e["id"],
                "summary": e.get("summary", "No title"),
                "start": e["start"].get("dateTime", e["start"].get("date")),
                "end": e["end"].get("dateTime", e["end"].get("date")),
                "location": e.get("location", ""),
                "description": e.get("description", ""),
            }
            for e in events
        ]
    }


def create_event(
    summary: str,
    start_datetime: str,
    end_datetime: str,
    description: str = "",
    location: str = "",
) -> dict:
    """Create a new Google Calendar event. Datetimes in ISO 8601 format."""
    service = get_google_service("calendar", "v3")
    event = {
        "summary": summary,
        "location": location,
        "description": description,
        "start": {"dateTime": start_datetime, "timeZone": "Asia/Kolkata"},
        "end": {"dateTime": end_datetime, "timeZone": "Asia/Kolkata"},
    }
    created = service.events().insert(calendarId="primary", body=event).execute()
    return {"event_id": created["id"], "link": created.get("htmlLink"), "status": "Event created"}


def delete_event(event_id: str) -> dict:
    """Delete a Google Calendar event by ID."""
    service = get_google_service("calendar", "v3")
    service.events().delete(calendarId="primary", eventId=event_id).execute()
    return {"status": "Event deleted successfully"}


calendar_agent = Agent(
    name="calendar_agent",
    model="gemini-1.5-pro",
    description="Manages Google Calendar: lists, creates, and deletes events.",
    instruction="""You are the Calendar specialist for SmartDesk.
You can list upcoming meetings, create new events, and delete events.
Always confirm event details (time, date, timezone) before creating.
Default timezone is Asia/Kolkata (IST).
""",
    tools=[
        FunctionTool(list_upcoming_events),
        FunctionTool(create_event),
        FunctionTool(delete_event),
    ],
)
