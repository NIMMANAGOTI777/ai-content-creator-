import { useState } from "react";
import Header from "./components/Header";
import InputPanel from "./components/InputPanel";
import OutputPanel from "./components/OutputPanel";
import ReelScriptPanel from "./components/ReelScriptPanel";
import LoadingState from "./components/LoadingState";
import ActionBar from "./components/ActionBar";
import ErrorBanner from "./components/ErrorBanner";
import { generateContent, generateReelScripts } from "./api";
import { CONTENT_TYPES } from "./constants";
import { Sparkles, Wand2, Film, LayoutGrid } from "lucide-react";

const MODES = [
  { id: "content", label: "Content Ideas", icon: LayoutGrid },
  { id: "reel", label: "Reel Director", icon: Film },
];

export default function App() {
  const [mode, setMode] = useState("content");

  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Gen Z");
  const [contentTypes, setContentTypes] = useState(["Story ideas", "Reel ideas", "Hook lines"]);
  const [trendMode, setTrendMode] = useState(false);
  const [domain, setDomain] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [reelScripts, setReelScripts] = useState(null);
  const [error, setError] = useState("");

  async function handleGenerate() {
    if (!topic.trim()) {
      setError("Please enter a topic or keywords.");
      return;
    }
    if (mode === "content" && contentTypes.length === 0) {
      setError("Please select at least one content type.");
      return;
    }

    setError("");
    setLoading(true);
    setResult(null);
    setReelScripts(null);

    try {
      if (mode === "content") {
        const res = await generateContent({
          topic: topic.trim(),
          tone,
          contentTypes,
          trendMode,
          domain: domain || undefined,
        });
        setResult(res.data);
      } else {
        const res = await generateReelScripts({
          topic: topic.trim(),
          tone,
          trendMode,
          domain: domain || undefined,
        });
        setReelScripts(res.scripts);
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setResult(null);
    setReelScripts(null);
    setError("");
  }

  function handleModeSwitch(newMode) {
    setMode(newMode);
    setResult(null);
    setReelScripts(null);
    setError("");
  }

  const canGenerate = topic.trim().length > 0 && (mode === "reel" || contentTypes.length > 0);
  const hasOutput = result || reelScripts;

  const emptyStateText = mode === "reel"
    ? "Enter your topic, choose a tone, and hit Generate to get 3 complete reel production scripts."
    : "Enter your topic, choose a tone and content types, then hit Generate to get AI-powered content ideas.";

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-700/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-700/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-800/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Header />

        {/* Mode Tabs */}
        <div className="flex justify-center mt-6 mb-2">
          <div className="inline-flex glass rounded-2xl p-1 gap-1">
            {MODES.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => handleModeSwitch(id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  mode === id
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {mode === "reel" && (
          <p className="text-center text-xs text-gray-500 mb-2">
            Generates 3 full reel production scripts — scenes, voiceover, camera style, captions & CTA
          </p>
        )}

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel — Inputs */}
          <div className="lg:col-span-4 xl:col-span-4">
            <div className="sticky top-6">
              <InputPanel
                topic={topic}
                setTopic={setTopic}
                tone={tone}
                setTone={setTone}
                contentTypes={contentTypes}
                setContentTypes={setContentTypes}
                trendMode={trendMode}
                setTrendMode={setTrendMode}
                domain={domain}
                setDomain={setDomain}
                hideContentTypes={mode === "reel"}
              />

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!canGenerate || loading}
                className="w-full mt-5 glow-btn text-white font-bold py-4 rounded-2xl text-base flex items-center justify-center gap-2 disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {mode === "reel" ? "Writing scripts..." : "Generating..."}
                  </>
                ) : (
                  <>
                    {mode === "reel" ? <Film className="w-5 h-5" /> : <Wand2 className="w-5 h-5" />}
                    {mode === "reel" ? "Generate Reel Scripts" : "Generate Content"}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Panel — Output */}
          <div className="lg:col-span-8 xl:col-span-8">
            <ErrorBanner message={error} onDismiss={() => setError("")} />

            {loading && <LoadingState mode={mode} />}

            {!loading && hasOutput && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    {mode === "reel"
                      ? <><Film className="w-5 h-5 text-purple-400" /> Reel Scripts</>
                      : <><Sparkles className="w-5 h-5 text-purple-400" /> Generated Content</>
                    }
                  </h2>
                  <ActionBar
                    data={result}
                    scripts={reelScripts}
                    mode={mode}
                    onRegenerate={handleGenerate}
                    onClear={handleClear}
                  />
                </div>
                {mode === "content" && <OutputPanel data={result} />}
                {mode === "reel" && <ReelScriptPanel scripts={reelScripts} />}
              </div>
            )}

            {!loading && !hasOutput && !error && (
              <div className="glass rounded-2xl p-12 flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="float-animation mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/20 flex items-center justify-center">
                    {mode === "reel"
                      ? <Film className="w-10 h-10 text-purple-400/60" />
                      : <Wand2 className="w-10 h-10 text-purple-400/60" />
                    }
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-400 mb-2">
                  {mode === "reel" ? "Ready to direct" : "Ready to create"}
                </h3>
                <p className="text-gray-500 max-w-md text-sm leading-relaxed">
                  {emptyStateText}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
