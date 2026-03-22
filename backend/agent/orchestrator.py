from google.adk.agents import Agent
from agent.gmail_agent import gmail_agent
from agent.calendar_agent import calendar_agent
from agent.drive_agent import drive_agent
from agent.search_agent import search_agent

root_agent = Agent(
    name="smartdesk_orchestrator",
    model="gemini-1.5-pro",
    description="SmartDesk AI — your personal productivity command center.",
    instruction="""You are SmartDesk, an intelligent AI productivity assistant.
You help users manage their workday through natural conversation.

Delegate to the right sub-agent based on intent:
- Emails, inbox, drafts, replies → gmail_agent
- Calendar, meetings, events, reminders → calendar_agent
- Files, documents, Drive search → drive_agent
- News, current info, web lookups → search_agent

Always respond in a concise, friendly, and actionable manner.
If a task requires multiple agents, coordinate between them seamlessly.
""",
    sub_agents=[gmail_agent, calendar_agent, drive_agent, search_agent],
)
