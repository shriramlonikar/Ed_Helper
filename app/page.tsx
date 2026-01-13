"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-800 text-white">

      <h1 className="text-4xl font-bold text-amber-400 mb-8">
        Welcome to ED Helper
      </h1>

      <div className="flex flex-col sm:flex-row gap-6">

        {/* Sign Up Button */}
        <button
          onClick={() => router.push("/sign-up_page")}
          className="bg-amber-400 text-zinc-900 font-semibold px-6 py-3 rounded-lg hover:bg-amber-500 transition"
        >
          Sign Up
        </button>

        {/* Sign In Button */}
        <button
          onClick={() => router.push("/sign-in_page")}
          className="bg-zinc-800 text-amber-400 font-semibold px-6 py-3 rounded-lg border border-amber-400 hover:bg-zinc-700 transition"
        >
          Sign In
        </button>

      </div>
    </div>
  );
}
