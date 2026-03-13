import { Copy, RefreshCw, Trash2, Download, Check } from "lucide-react";
import { useState } from "react";
import { SECTION_LABELS } from "../constants";

export default function ActionBar({ data, scripts, mode, onRegenerate, onClear }) {
  const [copied, setCopied] = useState(false);

  if (!data && !scripts) return null;

  function getAllText() {
    if (mode === "reel" && scripts) {
      let text = "=== NIAT AI Reel Director — Generated Scripts ===\n\n";
      scripts.forEach((s, i) => {
        text += `${"═".repeat(50)}\nREEL ${i + 1}: ${s.title}\n${"═".repeat(50)}\n`;
        text += `Theme: ${s.theme}\nDuration: ${s.duration}\n\n`;
        text += `HOOK:\n${s.hook}\n\n`;
        if (s.scenes?.length) {
          text += `SCENES:\n`;
          s.scenes.forEach((sc, j) => {
            text += `  Scene ${j + 1} (${sc.timestamp})\n`;
            text += `    Visual: ${sc.visual}\n`;
            if (sc.textOnScreen) text += `    Text: ${sc.textOnScreen}\n`;
            if (sc.audio) text += `    Audio: ${sc.audio}\n`;
          });
          text += "\n";
        }
        if (s.voiceover) text += `VOICEOVER:\n${s.voiceover}\n\n`;
        text += `Camera Style: ${s.cameraStyle}\nMusic: ${s.musicVibes}\n\n`;
        text += `Ending: ${s.endingMoment}\n\n`;
        text += `CAPTION:\n${s.hookLine}\n${s.caption}\n${s.cta}\n\n`;
      });
      return text;
    }

    let text = "=== NIAT AI Content Planner — Generated Content ===\n\n";
    Object.entries(data).forEach(([key, items]) => {
      if (Array.isArray(items) && items.length > 0) {
        const label = SECTION_LABELS[key] || key;
        text += `${label}\n${"─".repeat(40)}\n`;
        items.forEach((item, i) => {
          text += `  ${i + 1}. ${item}\n`;
        });
        text += "\n";
      }
    });
    return text;
  }

  function copyAll() {
    navigator.clipboard.writeText(getAllText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadText() {
    const blob = new Blob([getAllText()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = mode === "reel"
      ? `niat-reel-scripts-${Date.now()}.txt`
      : `niat-content-plan-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={copyAll}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass glass-hover text-sm font-medium text-gray-300 hover:text-white transition"
      >
        {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
        {copied ? "Copied!" : "Copy All"}
      </button>

      <button
        onClick={onRegenerate}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass glass-hover text-sm font-medium text-gray-300 hover:text-white transition"
      >
        <RefreshCw className="w-4 h-4" />
        Regenerate
      </button>

      <button
        onClick={downloadText}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass glass-hover text-sm font-medium text-gray-300 hover:text-white transition"
      >
        <Download className="w-4 h-4" />
        Download
      </button>

      <button
        onClick={onClear}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass glass-hover text-sm font-medium text-red-400 hover:text-red-300 transition"
      >
        <Trash2 className="w-4 h-4" />
        Clear
      </button>
    </div>
  );
}
