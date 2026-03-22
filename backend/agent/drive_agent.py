from google.adk.agents import Agent
from google.adk.tools import FunctionTool
from auth.google_oauth import get_google_service


def search_files(query: str, max_results: int = 5) -> dict:
    """Search for files in Google Drive by name or content."""
    service = get_google_service("drive", "v3")
    results = service.files().list(
        q=f"fullText contains '{query}' or name contains '{query}'",
        pageSize=max_results,
        fields="files(id, name, mimeType, modifiedTime, webViewLink)",
    ).execute()
    return {"files": results.get("files", [])}


def get_file_metadata(file_id: str) -> dict:
    """Get metadata and details of a specific Drive file."""
    service = get_google_service("drive", "v3")
    file = service.files().get(
        fileId=file_id,
        fields="id, name, mimeType, modifiedTime, webViewLink, size, owners",
    ).execute()
    return {"file": file}


def list_recent_files(max_results: int = 5) -> dict:
    """List recently modified files from Google Drive."""
    service = get_google_service("drive", "v3")
    results = service.files().list(
        pageSize=max_results,
        orderBy="modifiedTime desc",
        fields="files(id, name, mimeType, modifiedTime, webViewLink)",
    ).execute()
    return {"files": results.get("files", [])}


drive_agent = Agent(
    name="drive_agent",
    model="gemini-1.5-pro",
    description="Searches and retrieves files from Google Drive.",
    instruction="""You are the Google Drive specialist for SmartDesk.
You can search for files, list recent documents, and get file details.
When sharing file results, always include the webViewLink for direct access.
""",
    tools=[
        FunctionTool(search_files),
        FunctionTool(get_file_metadata),
        FunctionTool(list_recent_files),
    ],
)
