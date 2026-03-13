import { useState } from "react";
import {
  Film, Clock, Zap, Camera, Music, Play, Type,
  MessageSquare, Target, Copy, Check, ChevronDown, ChevronUp
} from "lucide-react";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="p-1.5 rounded-lg text-gray-500 hover:text-purple-400 hover:bg-purple-500/10 transition"
      title="Copy"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

function Badge({ children, color = "purple" }) {
  const colors = {
    purple: "bg-purple-500/15 text-purple-300 border-purple-500/20",
    blue: "bg-blue-500/15 text-blue-300 border-blue-500/20",
    green: "bg-green-500/15 text-green-300 border-green-500/20",
    yellow: "bg-yellow-500/15 text-yellow-300 border-yellow-500/20",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  );
}

function SceneCard({ scene, index }) {
  return (
    <div className="relative pl-8 pb-4">
      {/* Timeline line */}
      <div className="absolute left-3 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/40 to-transparent" />
      {/* Timeline dot */}
      <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-purple-500 border-2 border-dark-800" />

      <div className="bg-dark-800/50 rounded-xl border border-white/5 p-4 hover:border-purple-500/20 transition">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-bold text-purple-400">Scene {index + 1}</span>
          <Badge color="blue">{scene.timestamp}</Badge>
        </div>
        <div className="space-y-2 text-sm">
          {scene.visual && (
            <div className="flex gap-2">
              <span className="text-gray-500 flex-shrink-0 font-medium w-24">📷 Visual:</span>
              <span className="text-gray-300">{scene.visual}</span>
            </div>
          )}
          {scene.textOnScreen && (
            <div className="flex gap-2">
              <span className="text-gray-500 flex-shrink-0 font-medium w-24">🔤 Text:</span>
              <span className="text-purple-300 font-medium">"{scene.textOnScreen}"</span>
            </div>
          )}
          {scene.audio && (
            <div className="flex gap-2">
              <span className="text-gray-500 flex-shrink-0 font-medium w-24">🎵 Audio:</span>
              <span className="text-gray-400 italic">{scene.audio}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ReelScriptCard({ script, index }) {
  const [expanded, setExpanded] = useState(index === 0);

  function getFullScriptText() {
    let t = `REEL ${index + 1}: ${script.title}\n`;
    t += `Theme: ${script.theme}\n`;
    t += `Duration: ${script.duration}\n\n`;
    t += `HOOK:\n${script.hook}\n\n`;
    if (script.scenes?.length) {
      t += `SCENE BREAKDOWN:\n`;
      script.scenes.forEach((s, i) => {
        t += `Scene ${i + 1} (${s.timestamp})\n`;
        t += `  Visual: ${s.visual}\n`;
        if (s.textOnScreen) t += `  Text on Screen: ${s.textOnScreen}\n`;
        if (s.audio) t += `  Audio: ${s.audio}\n`;
      });
      t += "\n";
    }
    if (script.voiceover) t += `VOICEOVER:\n${script.voiceover}\n\n`;
    if (script.onScreenText?.length) t += `ON-SCREEN TEXT:\n${script.onScreenText.join("\n")}\n\n`;
    t += `CAMERA STYLE: ${script.cameraStyle}\n`;
    t += `MUSIC VIBE: ${script.musicVibes}\n\n`;
    t += `ENDING: ${script.endingMoment}\n\n`;
    t += `CAPTION:\n${script.caption}\n\n`;
    t += `HOOK LINE: ${script.hookLine}\n`;
    t += `CTA: ${script.cta}\n`;
    return t;
  }

  return (
    <div className="glass rounded-2xl border border-white/6 overflow-hidden mb-5">
      {/* Card Header */}
      <div
        className="flex items-start justify-between p-5 cursor-pointer hover:bg-white/[0.02] transition"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600/30 to-blue-600/30 border border-purple-500/20 flex items-center justify-center">
            <Film className="w-5 h-5 text-purple-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xs font-bold text-purple-400 tracking-widest uppercase">Reel {index + 1}</span>
              {script.duration && <Badge color="blue"><Clock className="w-3 h-3 mr-1" />{script.duration}</Badge>}
              {script.cameraStyle && <Badge color="green">{script.cameraStyle}</Badge>}
            </div>
            <h3 className="text-lg font-bold text-white truncate">{script.title}</h3>
            <p className="text-gray-400 text-sm mt-0.5">{script.theme}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0 ml-3">
          <CopyButton text={getFullScriptText()} />
          <button className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 transition">
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="px-5 pb-5 space-y-5">
          <div className="h-px bg-white/5" />

          {/* Hook */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <h4 className="text-sm font-bold text-yellow-400 uppercase tracking-wide">Hook (First 2–3 sec)</h4>
            </div>
            <div className="bg-yellow-500/5 border border-yellow-500/15 rounded-xl px-4 py-3 text-yellow-200 text-sm font-medium">
              {script.hook}
            </div>
          </div>

          {/* Scenes */}
          {script.scenes?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Play className="w-4 h-4 text-purple-400" />
                <h4 className="text-sm font-bold text-purple-400 uppercase tracking-wide">Scene-by-Scene Breakdown</h4>
              </div>
              <div>
                {script.scenes.map((scene, i) => (
                  <SceneCard key={i} scene={scene} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* Voiceover */}
          {script.voiceover && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4 text-blue-400" />
                <h4 className="text-sm font-bold text-blue-400 uppercase tracking-wide">Dialogue / Voiceover</h4>
              </div>
              <div className="bg-blue-500/5 border border-blue-500/15 rounded-xl px-4 py-3 text-gray-300 text-sm leading-relaxed italic">
                "{script.voiceover}"
              </div>
            </div>
          )}

          {/* On-Screen Text */}
          {script.onScreenText?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Type className="w-4 h-4 text-green-400" />
                <h4 className="text-sm font-bold text-green-400 uppercase tracking-wide">On-Screen Text</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {script.onScreenText.map((t, i) => (
                  <span key={i} className="bg-green-500/10 border border-green-500/20 text-green-300 text-xs font-bold px-3 py-1.5 rounded-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Camera + Music Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {script.cameraStyle && (
              <div className="bg-dark-800/40 rounded-xl border border-white/5 p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Camera className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Camera Style</span>
                </div>
                <p className="text-white text-sm font-medium">{script.cameraStyle}</p>
              </div>
            )}
            {script.musicVibes && (
              <div className="bg-dark-800/40 rounded-xl border border-white/5 p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Music className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Music / Trend</span>
                </div>
                <p className="text-white text-sm font-medium">{script.musicVibes}</p>
              </div>
            )}
          </div>

          {/* Ending Moment */}
          {script.endingMoment && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm">🎬</span>
                <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wide">Ending Moment</h4>
              </div>
              <div className="bg-dark-800/40 border border-white/5 rounded-xl px-4 py-3 text-gray-300 text-sm">
                {script.endingMoment}
              </div>
            </div>
          )}

          {/* Caption Block */}
          {(script.caption || script.hookLine || script.cta) && (
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/15 rounded-xl p-4 space-y-3">
              <h4 className="text-sm font-bold text-purple-300 uppercase tracking-wide">📲 Caption for the Reel</h4>
              {script.hookLine && (
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">Hook Line</span>
                  <p className="text-white font-bold text-sm mt-0.5">"{script.hookLine}"</p>
                </div>
              )}
              {script.caption && (
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">Full Caption</span>
                  <p className="text-gray-300 text-sm mt-0.5 leading-relaxed whitespace-pre-line">{script.caption}</p>
                </div>
              )}
              {script.cta && (
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <p className="text-blue-300 text-sm font-semibold">{script.cta}</p>
                </div>
              )}
              <div className="flex justify-end">
                <CopyButton text={`${script.hookLine}\n\n${script.caption}\n\n${script.cta}`} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ReelScriptPanel({ scripts }) {
  if (!scripts || scripts.length === 0) return null;

  return (
    <div>
      {scripts.map((script, i) => (
        <ReelScriptCard key={i} script={script} index={i} />
      ))}
    </div>
  );
}
