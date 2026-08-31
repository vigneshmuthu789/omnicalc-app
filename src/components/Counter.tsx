"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800 w-full max-w-sm">
      <div className="text-xs font-semibold tracking-wide uppercase text-zinc-500 dark:text-zinc-400">
        Interactive Component Demo
      </div>
      <div className="text-4xl font-black text-zinc-900 dark:text-zinc-100">
        {count}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setCount((prev) => prev - 1)}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
        >
          - Decrement
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-3 py-2 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
        >
          Reset
        </button>
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition shadow-sm"
        >
          + Increment
        </button>
      </div>
    </div>
  );
}
