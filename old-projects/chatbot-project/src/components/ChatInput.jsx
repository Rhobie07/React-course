import { useState } from "react";
import LoadingSpinner from "../assets/loading-spinner.gif";
import { Chatbot } from "supersimpledev";
import dayjs from "dayjs";
import "./ChatInput.css";

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  async function sendMessage() {
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        timestamp: dayjs().valueOf(),
      },
    ];

    const loadingMessage = {
      message: <img src={LoadingSpinner} className="loading-gif" />,
      sender: "robot",
      id: crypto.randomUUID(),
      timestamp: dayjs().valueOf(),
    };

    setChatMessages([...newChatMessages, loadingMessage]);

    setInputText("");

    setIsLoading(true);

    const response = await Chatbot.getResponseAsync(inputText);

    setIsLoading(false);

    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
        timestamp: dayjs().valueOf(),
      },
    ]);
  }
  return (
    <div className="chat-input-container">
      <input
        className="chat-input"
        placeholder="Send a message to chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        disabled={isLoading}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            sendMessage();
          }

          if (event.key === "Escape") {
            setInputText("");
          }
        }}
      />
      <button
        onClick={sendMessage}
        className="send-button"
        disabled={isLoading}
      >
        Send
      </button>

      <button className="clear-button" onClick={() => setChatMessages([])}>
        Clear
      </button>
    </div>
  );
}
