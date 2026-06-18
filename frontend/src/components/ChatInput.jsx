import { useState } from "react";

function ChatInput({ sendMessage, loading }) {
  const [input, setInput] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    await sendMessage(input);
    setInput("");
  };

  const handleKeyDown = async (e) => {
    // Enter = Send
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      if (!input.trim()) return;

      await sendMessage(input);
      setInput("");
    }

    // Shift + Enter = New Line
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border-t border-white/5 flex gap-3 items-end"
    >
      <textarea
        value={input}
        disabled={loading}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Message AI Chatbot..."
        rows={1}
        className="
          flex-1
          min-h-[56px]
          max-h-[200px]
          resize-none
          rounded-xl
          bg-gray-950
          border border-white/10
          px-4
          py-4
          text-white
          focus:outline-none
          focus:border-purple-500
          overflow-y-auto
        "
      />

      <button
        type="submit"
        disabled={loading}
        className="
          w-14
          h-14
          rounded-xl
          bg-purple-600
          hover:bg-purple-700
          text-white
          font-bold
          transition
          disabled:opacity-50
          shrink-0
        "
      >
        AI
      </button>
    </form>
  );
}

export default ChatInput;