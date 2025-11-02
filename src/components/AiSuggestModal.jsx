import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";

export default function AiSuggestModal({
  fieldLabel,
  open,
  onClose,
  onAccept,
  text,
  setText,
  initialPrompt,
  autoFetch,
}) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fetchedOnceRef = useRef(false); 

  async function fetchSuggestion() {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("/api/ai", { prompt: initialPrompt });
      setText(res.data?.suggestion || "");
    } catch (e) {
      setError(t("aiError"));
    } finally {
      setLoading(false);
    }
  }

  
  useEffect(() => {
    if (open && autoFetch && !fetchedOnceRef.current) {
      fetchedOnceRef.current = true;
      fetchSuggestion();
    }
    if (!open) {
      
      fetchedOnceRef.current = false;
      setError("");
      setLoading(false);
    }
  }, [open, autoFetch]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="bg-white rounded-xl shadow max-w-2xl w-full p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold">
            {t("suggestion")} — {fieldLabel}
          </h3>
          <button className="text-sm" onClick={onClose}>✕</button>
        </div>

        <div className="space-y-3">
          <div className="flex gap-2 items-center">
            <button onClick={fetchSuggestion} className="btn-secondary btn-help" disabled={loading}>
              {loading ? t("loading") || "Loading…" : t("regenerate") || "Regenerate"}
            </button>
            {error && <span className="text-red-600 text-sm" role="alert">{error}</span>}
          </div>

          {loading ? (
            <div className="animate-pulse space-y-2">
              <div className="h-4 bg-gray-200 rounded" />
              <div className="h-4 bg-gray-200 rounded w-5/6" />
              <div className="h-4 bg-gray-200 rounded w-4/6" />
              <div className="h-4 bg-gray-200 rounded w-2/3" />
            </div>
          ) : (
            <textarea
              className="input h-48"
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-label="AI suggestion"
            />
          )}

          <div className="flex justify-end gap-2">
            <button className="btn-secondary" onClick={onClose}>{t("discard")}</button>
            <button className="btn-primary" onClick={onAccept} disabled={loading}>
              {t("accept")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
