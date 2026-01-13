"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/sign-up", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Something went wrong");
      setLoading(false);
      return;
    }

    // success → redirect to dashboard or home
    router.push("/pdfIp");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-800 px-4">
      <div className="bg-zinc-700/80 backdrop-blur-md border border-zinc-600 rounded-2xl shadow-xl p-4 sm:p-8 w-full max-w-sm">

        <h1 className="text-amber-400 font-bold text-3xl text-center mb-6">
          Sign Up
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-600 
                       focus:outline-none focus:border-amber-400 transition"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-600 
                       focus:outline-none focus:border-amber-400 transition"
          />

          <input
            name="username"
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
            className="bg-zinc-800 text-white px-4 py-2 rounded-lg border border-zinc-600 
                       focus:outline-none focus:border-amber-400 transition"
          />

          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-amber-400 text-zinc-900 font-semibold py-2 rounded-lg 
                       hover:bg-amber-500 transition disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        <p className="text-zinc-400 text-sm text-center mt-4">
          Already have an account?
          <Link
            href="/sign-in_page"
            className="text-amber-400 hover:underline ml-1"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Page;
