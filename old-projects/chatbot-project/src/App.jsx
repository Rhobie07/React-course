import { useState, useEffect } from "react";
import { ChatInput } from "./components/ChatInput";
import { ChatMessages } from "./components/ChatMessages";
import { Chatbot } from "supersimpledev";

import "./App.css";

function App() {
  const [chatMessages, setChatMessages] = useState(
    JSON.parse(localStorage.getItem("chatMessages")) || [],
    [],
  );

  useEffect(() => {
    Chatbot.addResponses({
      "What is your name?": "My name is Supersimpledev Chatbot.",
      "What can you do?":
        "I can answer questions and have conversations with you. Try asking me something!",
    });
  }, []);

  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(chatMessages));
  }, [chatMessages]);

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
