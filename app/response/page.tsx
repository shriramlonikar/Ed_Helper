"use client";

import React, { useEffect, useState } from "react";

const ResponsePage = () => {
  const [response, setResponse] = useState("");

  useEffect(() => {
    const stored = sessionStorage.getItem("ai_response");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored) setResponse(stored);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 p-4 sm:p-8">
      <h1 className="text-amber-400 text-3xl font-bold mb-6">
        AI Generated Response
      </h1>

      {!response && (
        <p className="text-zinc-400">No response found. Please generate again.</p>
      )}

      {response && (
        <pre className="bg-zinc-800 border border-zinc-700 rounded-lg p-6 whitespace-pre-wrap text-sm">
          {response}
        </pre>
      )}
    </div>
  );
};

export default ResponsePage;
