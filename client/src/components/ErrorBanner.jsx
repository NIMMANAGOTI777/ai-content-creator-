import { AlertCircle, X } from "lucide-react";

export default function ErrorBanner({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 mb-4">
      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
      <p className="text-red-300 text-sm flex-1">{message}</p>
      <button onClick={onDismiss} className="text-red-400 hover:text-red-300 transition">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
