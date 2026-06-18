import { useEffect, useRef } from "react";

function ChatMessages({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-4">

      {messages.map((message, index) => (
        <div
          key={index}
          className={`flex items-start gap-3 ${
            message.role === "user"
              ? "justify-end"
              : ""
          }`}
        >
          <div
            className={`max-w-[80%] px-4 py-3 rounded-2xl whitespace-pre-wrap text-sm ${
              message.role === "user"
                ? "bg-purple-600 text-white rounded-tr-none"
                : "bg-gray-900/60 border border-white/5 text-gray-200 rounded-tl-none"
            }`}
          >
            {message.content}
          </div>
        </div>
      ))}

      {loading && (
        <div className="bg-gray-900/60 border border-white/5 px-4 py-3 rounded-2xl w-fit">
          Thinking...
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}

export default ChatMessages;