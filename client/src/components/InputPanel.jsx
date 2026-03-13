import { TONES, CONTENT_TYPES, DOMAINS } from "../constants";
import { Zap, ChevronDown } from "lucide-react";

export default function InputPanel({
  topic,
  setTopic,
  tone,
  setTone,
  contentTypes,
  setContentTypes,
  trendMode,
  setTrendMode,
  domain,
  setDomain,
  hideContentTypes = false,
}) {
  function toggleContentType(type) {
    setContentTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }

  function selectAllTypes() {
    setContentTypes([...CONTENT_TYPES]);
  }

  function clearAllTypes() {
    setContentTypes([]);
  }

  return (
    <div className="space-y-5">
      {/* Topic Input */}
      <div className="glass rounded-2xl p-5">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          📝 Topic / Keywords
        </label>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder={"e.g. NIAT Hackathon Season 3\nRegistrations open – builders only\nPrize pool ₹1L\nAI + Robotics + Web tracks\nDemo day is coming\nMentors from top startups"}
          rows={5}
          className="w-full bg-dark-800/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition resize-none text-sm leading-relaxed"
        />
      </div>

      {/* Tone Selector */}
      <div className="glass rounded-2xl p-5">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          🎨 Tone
        </label>
        <div className="relative">
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full bg-dark-800/60 border border-white/10 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition text-sm cursor-pointer"
          >
            {TONES.map((t) => (
              <option key={t} value={t} className="bg-dark-800">
                {t}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Content Types — hidden in Reel Director mode */}
      {!hideContentTypes && (
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-semibold text-gray-300">
            📋 Content Types
          </label>
          <div className="flex gap-2">
            <button
              onClick={selectAllTypes}
              className="text-xs text-purple-400 hover:text-purple-300 transition"
            >
              Select All
            </button>
            <span className="text-gray-600">|</span>
            <button
              onClick={clearAllTypes}
              className="text-xs text-gray-400 hover:text-gray-300 transition"
            >
              Clear
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {CONTENT_TYPES.map((type) => (
            <label
              key={type}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-all text-sm ${
                contentTypes.includes(type)
                  ? "bg-purple-600/15 border border-purple-500/30 text-purple-300"
                  : "bg-dark-800/40 border border-white/5 text-gray-400 hover:border-white/10"
              }`}
            >
              <input
                type="checkbox"
                checked={contentTypes.includes(type)}
                onChange={() => toggleContentType(type)}
                className="hidden"
              />
              <div
                className={`w-4 h-4 rounded flex items-center justify-center flex-shrink-0 transition ${
                  contentTypes.includes(type)
                    ? "bg-purple-500"
                    : "border border-gray-600"
                }`}
              >
                {contentTypes.includes(type) && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="truncate">{type}</span>
            </label>
          ))}
        </div>
      </div>
      )}

      {/* Trend Mode */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className={`w-4 h-4 ${trendMode ? "text-yellow-400" : "text-gray-500"}`} />
            <div>
              <span className="text-sm font-semibold text-gray-300">Trend Mode</span>
              <p className="text-xs text-gray-500 mt-0.5">
                Infuse trending phrases & power words
              </p>
            </div>
          </div>
          <button
            onClick={() => setTrendMode(!trendMode)}
            className={`relative w-12 h-6 rounded-full transition-all ${
              trendMode
                ? "bg-gradient-to-r from-purple-600 to-blue-500"
                : "bg-dark-800 border border-white/10"
            }`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
                trendMode ? "left-[26px]" : "left-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Domain Selector */}
      <div className="glass rounded-2xl p-5">
        <label className="block text-sm font-semibold text-gray-300 mb-2">
          � Focus Area <span className="text-gray-500 font-normal">(optional)</span>
        </label>
        <div className="relative">
          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="w-full bg-dark-800/60 border border-white/10 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition text-sm cursor-pointer"
          >
            <option value="" className="bg-dark-800">None</option>
            {DOMAINS.map((d) => (
              <option key={d} value={d} className="bg-dark-800">
                {d}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
