import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    const response = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });

    const data = await response.json();
    setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
  }

  function deleteMessage(index) {
    setMessages((prev) => {
      const newMessages = [...prev];
      if (newMessages[index].role === "user") {
        newMessages.splice(index, 2);
      } else {
        newMessages.splice(index, 1);
      }
      return newMessages;
    });
  }

  return (
    <div className="bg-gray-950 text-white h-screen flex text-sm">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 p-5 flex flex-col gap-4 border-r border-gray-800">
        <h1 className="text-lg font-bold text-emerald-400">🤖 My Assistant</h1>
        <p className="text-gray-400 text-xs">I can help you with:</p>
        <ul className="flex flex-col gap-2 text-gray-300 text-xs">
          <li>🔍 Web Search</li>
          <li>📧 Read & Send Emails</li>
          <li>📅 Create & Update Events</li>
          <li>✅ Manage Tasks</li>
          <li>📄 Create & Update Docs</li>
          <li>💰 Track Expenses</li>
        </ul>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gray-900 border-b border-gray-800 p-4 font-semibold text-emerald-400">
          Chat
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`relative group max-w-xl px-4 py-2 rounded-2xl text-sm ${
                msg.role === "user"
                  ? "bg-emerald-600 self-end"
                  : "bg-gray-800 self-start"
              }`}
            >
              {msg.text}

              {/* Delete button - shows on hover */}
              <button
                onClick={() => deleteMessage(i)}
                className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full w-5 h-5 text-xs hidden group-hover:flex items-center justify-center"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-800 flex gap-2">
          <input
            className="flex-1 bg-gray-800 rounded-xl px-4 py-2 outline-none text-sm placeholder-gray-500"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            className="bg-emerald-600 hover:bg-emerald-700 px-5 py-2 rounded-xl font-semibold"
            onClick={sendMessage}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
