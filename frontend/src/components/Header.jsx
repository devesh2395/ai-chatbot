import SocialPanel from "./SocialPanel";

function Header() {
  return (
    <header className="border-b border-white/5 bg-gray-900/90">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

        <div className="flex items-center gap-4">
          <button
            disabled
            className="
              w-12 h-12
              rounded-xl
              bg-purple-600
              text-white
              font-bold
              animate-pulse
            "
          >
            AI
          </button>

          <div>
            <h1 className="text-xl font-bold text-white">
              AI Chatbot
            </h1>

            <p className="text-xs text-gray-400">
              Intelligent Conversational Assistant
            </p>
          </div>
        </div>

        <SocialPanel />
      </div>
    </header>
  );
}

export default Header;