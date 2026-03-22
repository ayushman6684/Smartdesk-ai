import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [sessionId] = useState(() => `session_${Date.now()}`);

  return (
    <div style={{ display: "flex", height: "100vh", width: "100%" }}>
      <Sidebar />
      <ChatWindow sessionId={sessionId} />
    </div>
  );
}
