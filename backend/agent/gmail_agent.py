from google.adk.agents import Agent
from google.adk.tools import FunctionTool
from auth.google_oauth import get_google_service


def list_emails(max_results: int = 5) -> dict:
    """List recent unread emails from Gmail."""
    service = get_google_service("gmail", "v1")
    results = service.users().messages().list(
        userId="me", labelIds=["UNREAD"], maxResults=max_results
    ).execute()
    messages = results.get("messages", [])
    emails = []
    for msg in messages:
        detail = service.users().messages().get(
            userId="me", id=msg["id"], format="metadata",
            metadataHeaders=["From", "Subject", "Date"]
        ).execute()
        headers = {h["name"]: h["value"] for h in detail["payload"]["headers"]}
        emails.append({
            "id": msg["id"],
            "from": headers.get("From", ""),
            "subject": headers.get("Subject", ""),
            "date": headers.get("Date", ""),
            "snippet": detail.get("snippet", ""),
        })
    return {"emails": emails}


def get_email_body(message_id: str) -> dict:
    """Get the full body of a specific email."""
    import base64
    service = get_google_service("gmail", "v1")
    detail = service.users().messages().get(
        userId="me", id=message_id, format="full"
    ).execute()
    parts = detail.get("payload", {}).get("parts", [])
    body = ""
    for part in parts:
        if part.get("mimeType") == "text/plain":
            data = part.get("body", {}).get("data", "")
            body = base64.urlsafe_b64decode(data).decode("utf-8")
            break
    return {"body": body, "snippet": detail.get("snippet", "")}


def draft_reply(to: str, subject: str, body: str) -> dict:
    """Create a draft reply email."""
    import base64
    from email.mime.text import MIMEText
    service = get_google_service("gmail", "v1")
    message = MIMEText(body)
    message["to"] = to
    message["subject"] = subject
    raw = base64.urlsafe_b64encode(message.as_bytes()).decode()
    draft = service.users().drafts().create(
        userId="me", body={"message": {"raw": raw}}
    ).execute()
    return {"draft_id": draft["id"], "status": "Draft created successfully"}


gmail_agent = Agent(
    name="gmail_agent",
    model="gemini-1.5-pro",
    description="Handles Gmail: listing, reading, summarizing, and drafting emails.",
    instruction="""You are the Gmail specialist for SmartDesk.
You can list unread emails, read email content, summarize threads,
and create draft replies. Always summarize long emails concisely.
""",
    tools=[
        FunctionTool(list_emails),
        FunctionTool(get_email_body),
        FunctionTool(draft_reply),
    ],
)
