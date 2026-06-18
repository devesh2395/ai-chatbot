import { useState } from "react";
import Header from "./components/Header";
import ChatMessages from "./components/ChatMessages";
import ChatInput from "./components/ChatInput";

function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I am optimized and ready to assist.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const sendMessage = async (input) => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: input,
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messages: updatedMessages,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail ||
          "Backend request failed."
        );
      }

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: data.bot_response,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: `Error: ${error.message}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-950 text-gray-100 flex flex-col h-screen overflow-hidden">
      <Header />

      <main className="flex-1 min-h-0 max-w-7xl mx-auto w-full px-4 py-6">
        <div className="h-full flex flex-col bg-gray-900/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">

          {/* Chat Header */}
          <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center shrink-0">
            <div>
              <h2 className="text-white font-semibold">
                AI Core System v4.0
              </h2>

              <p className="text-xs text-gray-400">
                Advanced Neural Processing Interface
              </p>
            </div>

            <div className="flex items-center gap-2 text-green-400 text-xs">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              SECURE CONNECTION
            </div>
          </div>

          <ChatMessages
            messages={messages}
            loading={loading}
          />

          <ChatInput
            sendMessage={sendMessage}
            loading={loading}
          />

          <div className="text-center text-xs text-gray-500 py-3 border-t border-white/5 shrink-0">
            AI can make mistakes. Verify critical code and deployment info.
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;