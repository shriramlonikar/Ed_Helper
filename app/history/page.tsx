"use client";

import React, { useEffect, useState } from "react";

interface Answer {
  _id: string;
  content: string;
  createdAt: string;
}


const HistoryPage = () => {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      const res = await fetch("/api/history");
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to load history");
        setLoading(false);
        return;
      }

      setAnswers(data.answers);
      setLoading(false);
    }

    fetchHistory();
  }, []);

  async function handleDeleteHistory() {
  if (!confirm("Are you sure you want to delete all history?")) return;

  const res = await fetch("/api/history", {
    method: "DELETE"
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.error || "Failed to delete history");
    return;
  }

  // Clear UI instantly
  setAnswers([]);
    }

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 p-4 sm:p-8">

      {/* Header with Delete Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-amber-400 text-3xl font-bold">
          Your AI History
        </h1>

        {answers.length > 0 && (
          <button
            onClick={handleDeleteHistory}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Delete History
          </button>
        )}
      </div>

      {loading && <p className="text-zinc-400">Loading...</p>}

      {error && <p className="text-red-400">{error}</p>}

      {!loading && answers.length === 0 && (
        <p className="text-zinc-400">No history yet.</p>
      )}

      {/* History Cards */}
      <div className="space-y-6">
        {answers.map((ans) => (
          <div
            key={ans._id}
            className="bg-zinc-800 border border-zinc-700 rounded-lg p-5"
          >
            <p className="text-xs text-zinc-500 mb-2">
              {new Date(ans.createdAt).toLocaleString()}
            </p>

            <pre className="whitespace-pre-wrap text-sm text-zinc-200">
              {ans.content}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryPage;
