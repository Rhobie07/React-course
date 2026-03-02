import { useRef } from "react";
import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/user.png";
import "./ChatMessage.css";
import dayjs from "dayjs";

export function ChatMessage({ message, sender, timestamp }) {
  const messageRef = useRef(null);

  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "robot" && (
        <img src={RobotProfileImage} className="chat-message-profile" />
      )}
      <div className="chat-message" ref={messageRef}>
        {message}
        <div className="chat-message-timestamp">
          {timestamp && (
            <div className="chat-message-time">
              {dayjs(timestamp).format("h:mma")}
            </div>
          )}
        </div>
      </div>

      {sender === "user" && (
        <img src={UserProfileImage} className="chat-message-profile" />
      )}
    </div>
  );
}
