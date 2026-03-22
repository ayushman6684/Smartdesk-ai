from google.adk.agents import Agent
from google.adk.tools import google_search

search_agent = Agent(
    name="search_agent",
    model="gemini-1.5-pro",
    description="Searches the web for real-time information and current events.",
    instruction="""You are the Web Search specialist for SmartDesk.
Use Google Search to find current information, news, and real-time data.
Always cite your sources and present information in a clear, concise format.
""",
    tools=[google_search],
)
