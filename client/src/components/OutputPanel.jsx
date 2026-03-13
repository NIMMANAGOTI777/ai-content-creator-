import { SECTION_LABELS } from "../constants";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

function ContentSection({ sectionKey, items }) {
  const [copiedIdx, setCopiedIdx] = useState(null);

  const label = SECTION_LABELS[sectionKey] || sectionKey;

  function copyItem(text, idx) {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  }

  if (!items || items.length === 0) return null;

  return (
    <div className="glass rounded-2xl p-5 mb-4">
      <h3 className="text-lg font-bold text-white mb-3">{label}</h3>
      <div className="space-y-2.5">
        {items.map((item, i) => (
          <div
            key={i}
            className="group flex items-start gap-3 bg-dark-800/40 rounded-xl px-4 py-3 border border-white/5 hover:border-purple-500/20 transition"
          >
            <span className="text-purple-400 font-bold text-sm mt-0.5 flex-shrink-0">
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-gray-300 text-sm leading-relaxed flex-1">{item}</p>
            <button
              onClick={() => copyItem(item, i)}
              className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-purple-400 transition flex-shrink-0 mt-0.5"
              title="Copy"
            >
              {copiedIdx === i ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OutputPanel({ data }) {
  if (!data) return null;

  const sections = Object.keys(data).filter(
    (k) => Array.isArray(data[k]) && data[k].length > 0
  );

  if (sections.length === 0) {
    return (
      <div className="glass rounded-2xl p-8 text-center text-gray-500">
        No content generated. Try different inputs.
      </div>
    );
  }

  return (
    <div>
      {sections.map((key) => (
        <ContentSection key={key} sectionKey={key} items={data[key]} />
      ))}
    </div>
  );
}
