import { useEffect, useState } from "react";
import { socket } from "../socket/socket"

const AdminChat = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("joinRoom", { room: "admin-user" });

    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  const sendMessage = () => {
    socket.emit("sendMessage", {
      room: "admin-user",
      message,
      sender: "Admin"
    });
    setMessage("");
  };

  return (
    <div>
      <h2>Admin Chat</h2>

      {messages.map((msg, i) => (
        <p key={i}>
          <b>{msg.sender}:</b> {msg.message} ({msg.time})
        </p>
      ))}

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default AdminChat;
