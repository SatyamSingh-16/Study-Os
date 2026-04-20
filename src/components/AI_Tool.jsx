import React, { useState } from "react";

async function fetchMathJs(expr) {
  const url = `https://api.mathjs.org/v4/?expr=${encodeURIComponent(expr)}`;
  const res = await fetch(url);
  const text = await res.text();
  return text;
}

async function fetchWikipediaSummary(query) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=extracts&exintro=1&explaintext=1&generator=search&gsrlimit=1&srsearch=${encodeURIComponent(
    query,
  )}`;

  const res = await fetch(url);
  const data = await res.json();
  const pages = data?.query?.pages;
  const firstPage = pages ? Object.values(pages)[0] : null;

  const title = firstPage?.title;
  const extract = firstPage?.extract;

  if (!extract) {
    throw new Error("No good Wikipedia match found.");
  }

  return `Wikipedia (${title})\n\n${extract}`;
}

function looksLikeMathAnswer(text) {
  if (!text) return false;
  const t = String(text).trim().toLowerCase();
  if (t.length === 0) return false;
  if (t.includes("error")) return false;
  if (t.includes("syntaxerror")) return false;
  return true;
}

export default function AI_Tool() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ask = async () => {
    const q = query.trim();
    if (!q) return;
    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const mathText = await fetchMathJs(q);
      if (looksLikeMathAnswer(mathText)) {
        setAnswer(`Math.js result\n\n${mathText}`);
      } else {
        const wiki = await fetchWikipediaSummary(q);
        setAnswer(wiki);
      }
    } catch {
      // If mathjs fails due to CORS or expression errors, try Wikipedia.
      try {
        const wiki = await fetchWikipediaSummary(q);
        setAnswer(wiki);
      } catch {
        setError(
          "Could not fetch an answer. Try rephrasing your question (or just use a math expression like `2+2`).",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 relative z-10 max-w-3xl mx-auto">
      <header className="mb-8">
        <h2 className="text-6xl font-black text-white uppercase tracking-tighter italic">
          AI Tools
        </h2>
        <p className="text-gray-500 font-mono text-sm mt-2">
          Free math solutions + basic concept explanations
        </p>
      </header>

      <div className="bg-[#1A1728]/40 border border-[#1F1B2D] rounded-3xl p-8">
        <div className="space-y-4">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask a math question, calculation, or a concept (e.g. solve x^2-5x+6=0)"
            className="w-full min-h-[120px] bg-[#0B0914] border border-[#2A253E] p-4 rounded-2xl text-white outline-none focus:border-[#8B7FF9] [color-scheme:dark]"
          />

          <div className="flex gap-4">
            <button
              onClick={ask}
              disabled={loading}
              className="flex-1 bg-[#8B7FF9] py-4 rounded-2xl text-white font-black uppercase tracking-widest shadow-lg shadow-purple-500/20 disabled:opacity-60"
            >
              {loading ? "Thinking..." : "Ask"}
            </button>
            <button
              onClick={() => {
                setQuery("");
                setAnswer("");
                setError("");
              }}
              className="px-6 py-4 rounded-2xl text-gray-500 font-bold text-sm uppercase tracking-widest border border-[#2A253E] hover:text-white hover:border-[#8B7FF9]"
            >
              Clear
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-6 p-4 rounded-2xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm whitespace-pre-wrap">
            {error}
          </div>
        )}

        {answer && (
          <div className="mt-6 p-5 rounded-2xl border border-[#2A253E] bg-[#0B0914]/40">
            <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">
              Answer
            </div>
            <pre className="whitespace-pre-wrap text-gray-200 text-sm leading-relaxed">
              {answer}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
