import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="text-center pt-8 pb-4 px-4">
      <div className="inline-flex items-center gap-2 mb-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1">
        <span className="text-xs font-semibold text-purple-400 tracking-widest uppercase">NIAT · NxtWave Institute of Advanced Technologies</span>
      </div>
      <div className="inline-flex items-center gap-3 mb-3 mt-2">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/20">
          <Sparkles className="w-7 h-7 text-purple-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
          AI Content Planner
        </h1>
      </div>
      <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
        Generate campus-authentic social media content — built for NIAT builders, hackers & innovators.
        <br />
        <span className="text-gray-500 text-sm">
          Hackathons · Buildathons · Student Startups · Innovation Labs · Campus Culture
        </span>
      </p>
    </header>
  );
}
