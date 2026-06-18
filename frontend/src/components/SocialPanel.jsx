function SocialPanel() {
  return (
    <div className="flex items-center gap-3">

      <a
        href="https://github.com"
        target="_blank"
        rel="noreferrer"
        className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition"
      >
        <img
          src="https://cdn.simpleicons.org/github/ffffff"
          alt="GitHub"
          className="w-5 h-5"
        />
      </a>

      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noreferrer"
        className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition"
      >
        <img
          src="https://cdn.simpleicons.org/linkedin/ffffff"
          alt="LinkedIn"
          className="w-5 h-5"
        />
      </a>

      <a
        href="https://youtube.com"
        target="_blank"
        rel="noreferrer"
        className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition"
      >
        <img
          src="https://cdn.simpleicons.org/youtube/ffffff"
          alt="YouTube"
          className="w-5 h-5"
        />
      </a>
    </div>
  );
}

export default SocialPanel;