"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const PdfIpPage = () => {
  const router = useRouter();

  // Two separate PDF groups
  const [theoryFiles, setTheoryFiles] = useState<File[]>([]);
  const [questionFiles, setQuestionFiles] = useState<File[]>([]);

  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");
  const [error, setError] = useState("");

  // File handlers
  function handleTheoryChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    setTheoryFiles(prev => [...prev, ...files]);
  }

  function handleQuestionChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;
    setQuestionFiles(prev => [...prev, ...files]);
  }

  function handleSeeHistory() {
    router.push("/history");
  }

  function handleSeeResponse() {
    router.push("/response");
  }

  async function handleLogout() {
    await fetch("/api/auth/log-out", { method: "POST" });
    router.push("/sign-in_page");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setResponse("");

    if (theoryFiles.length === 0 || questionFiles.length === 0) {
      setError("Please upload both Theory PDFs and Question PDFs");
      return;
    }

    const formData = new FormData();

    // Append separately
    theoryFiles.forEach((file) => formData.append("theoryFiles", file));
    questionFiles.forEach((file) => formData.append("questionFiles", file));

    setLoading(true);

    const res = await fetch("/api/process-pdfs", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Processing failed");
      return;
    }

    sessionStorage.setItem("ai_response", data.data);
    setResponse("ready");
  }

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-800">

      {/* Top-right buttons */}
      <div className="absolute top-6 right-6 flex gap-3">
        <button
          onClick={handleSeeHistory}
          className="bg-zinc-800 text-amber-400 font-semibold px-5 py-2 rounded-lg border border-amber-400 hover:bg-zinc-700 transition"
        >
          See History →
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-zinc-700/80 backdrop-blur-md border border-zinc-600 rounded-2xl shadow-xl p-4 sm:p-8 w-full max-w-4xl mx-4">
        <h1 className="text-amber-400 font-bold text-3xl text-center mb-8">
          Upload Study Material
        </h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {/* Theory PDFs Card */}
          <div className="bg-zinc-800 border border-zinc-600 rounded-xl p-5 flex flex-col items-center">
            <h2 className="text-amber-400 font-semibold mb-3">
              Theory Content PDFs
            </h2>

            <input
              type="file"
              accept="application/pdf"
              multiple
              onChange={handleTheoryChange}
              className="text-zinc-300"
            />

            <p className="text-xs text-zinc-400 mt-2">
              {theoryFiles.length} file(s) selected
            </p>
          </div>

          {/* Question PDFs Card */}
          <div className="bg-zinc-800 border border-zinc-600 rounded-xl p-5 flex flex-col items-center">
            <h2 className="text-amber-400 font-semibold mb-3">
              Question Paper PDFs
            </h2>

            <input
              type="file"
              accept="application/pdf"
              multiple
              onChange={handleQuestionChange}
              className="text-zinc-300"
            />

            <p className="text-xs text-zinc-400 mt-2">
              {questionFiles.length} file(s) selected
            </p>
          </div>

          {/* Submit button full width */}
          <div className="col-span-1 sm:col-span-2 flex flex-col items-center mt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-amber-400 text-zinc-900 font-semibold py-2 px-8 rounded-lg 
                         hover:bg-amber-500 transition disabled:opacity-50"
            >
              {loading ? "Processing..." : "Generate Answers"}
            </button>

            {error && (
              <p className="text-red-400 text-sm mt-3">{error}</p>
            )}
          </div>
        </form>
      </div>

      {/* See Response Button */}
      {response === "ready" && (
        <button
          onClick={handleSeeResponse}
          className="mt-6 bg-amber-400 text-zinc-900 font-semibold px-6 py-2 rounded-lg hover:bg-amber-500 transition"
        >
          See Response →
        </button>
      )}
    </div>
  );
};

export default PdfIpPage;
