"use client";
import { useState, useEffect, useRef } from "react";
import * as Ably from "ably";

interface Message {
  username: string;
  text: string;
  timestamp: string;
}

export default function ChatApp() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [username, setUsername] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const channelRef = useRef<Ably.RealtimeChannel | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const connectToChat = async () => {
    if (!username.trim()) return;

    try {
      const client = new Ably.Realtime({
        key: process.env.NEXT_PUBLIC_ABLY_API_KEY,
      });

      const channel = client.channels.get("chat-room");
      channelRef.current = channel;

      channel.subscribe("message", (message: Ably.Message) => {
        setMessages((prev) => [...prev, message.data as Message]);
      });

      setIsConnected(true);

      // Send join message
      channel.publish("message", {
        username: "System",
        text: `${username} joined the chat`,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Connection error:", error);
      alert("Failed to connect. Check your API key!");
    }
  };

  const sendMessage = () => {
    if (!inputMessage.trim() || !channelRef.current) return;

    const messageData: Message = {
      username,
      text: inputMessage,
      timestamp: new Date().toISOString(),
    };

    channelRef.current.publish("message", messageData);
    setInputMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (!isConnected) {
        connectToChat();
      } else {
        sendMessage();
      }
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
            💬 Join Chat
          </h1>
          <input
            type="text"
            placeholder="Enter your name..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyPress}
            className="w-full p-3 border-2 border-gray-300 rounded-lg mb-4 focus:border-blue-500 focus:outline-none"
          />
          <button
            onClick={connectToChat}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Join Chat Room
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-blue-600 p-4">
      <div
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        style={{ height: "calc(100vh - 2rem)" }}
      >
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
          <h1 className="text-2xl font-bold">Chat Room</h1>
          <p className="text-sm text-blue-100">Welcome, {username}!</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.username === username ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs rounded-lg p-3 ${
                  msg.username === username
                    ? "bg-blue-600 text-white"
                    : msg.username === "System"
                    ? "bg-gray-200 text-gray-600 text-center text-sm italic"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                {msg.username !== "System" && (
                  <div className="font-semibold text-sm mb-1">
                    {msg.username}
                  </div>
                )}
                <div>{msg.text}</div>
                <div className="text-xs opacity-70 mt-1">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t bg-gray-50">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type a message..."
              className="flex-1 p-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
