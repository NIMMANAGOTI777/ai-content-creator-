export default function LoadingState({ mode = "content" }) {
  const label = mode === "reel" ? "Writing reel scripts..." : "Generating content...";
  const sub = mode === "reel" ? "Crafting scenes, hooks & captions for you" : "AI is crafting ideas for you";
  return (
    <div className="glass rounded-2xl p-10 flex flex-col items-center justify-center gap-4">
      {/* Animated spinner */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-purple-500/20" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-purple-500 animate-spin" />
        <div className="absolute inset-2 rounded-full border-2 border-transparent border-t-blue-500 animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
        <div className="absolute inset-4 rounded-full border-2 border-transparent border-t-violet-400 animate-spin" style={{ animationDuration: "2s" }} />
      </div>

      <div className="text-center">
        <p className="text-white font-semibold text-lg">{label}</p>
        <p className="text-gray-500 text-sm mt-1">{sub}</p>
      </div>

      {/* Shimmer bars */}
      <div className="w-full max-w-sm space-y-3 mt-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-3 rounded-full loading-shimmer bg-dark-700"
            style={{
              width: `${85 - i * 10}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
