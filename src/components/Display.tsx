'use client';

import React, { useState } from 'react';

interface DisplayProps {
  expression: string;
  result: string;
  error: string | null;
  memoryValue: number | null;
  onBackspace: () => void;
  onClear: () => void;
}

export const Display: React.FC<DisplayProps> = ({
  expression,
  result,
  error,
  memoryValue,
  onBackspace,
  onClear,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = error ? expression : result || expression || '0';
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  // Determine font size dynamically based on length
  const getResultFontSize = (text: string) => {
    const len = text.length;
    if (len > 18) return 'text-xl sm:text-2xl';
    if (len > 12) return 'text-2xl sm:text-3xl';
    if (len > 8) return 'text-3xl sm:text-4xl';
    return 'text-4xl sm:text-5xl';
  };

  return (
    <div className="w-full bg-slate-950/90 rounded-2xl p-4 sm:p-5 border border-slate-800 shadow-inner flex flex-col justify-between min-h-[140px] relative overflow-hidden group">
      {/* Ambient background glow inside screen */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top bar indicators & controls */}
      <div className="flex items-center justify-between text-xs font-mono mb-2 text-slate-400">
        <div className="flex items-center gap-2">
          {memoryValue !== null && memoryValue !== 0 && (
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold tracking-wider">
              M: {memoryValue}
            </span>
          )}
          {copied && (
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] animate-pulse">
              Copied to Clipboard!
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleCopy}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title="Copy Result"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button
            onClick={onBackspace}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-rose-400 transition-colors"
            title="Backspace"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M3 12l6.414-6.414a2 2 0 011.414-.586H19a2 2 0 012 2v12a2 2 0 01-2 2h-9.172a2 2 0 01-1.414-.586L3 12z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Display Lines */}
      <div className="flex flex-col items-end justify-end w-full space-y-1">
        {/* Upper Line: Current Full Expression */}
        <div className="w-full text-right text-slate-400 font-mono text-sm sm:text-base truncate tracking-wide min-h-[24px]">
          {expression || '\u00A0'}
        </div>

        {/* Lower Line: Main Result / Error Output */}
        <div className="w-full text-right font-mono font-bold tracking-tight text-white truncate transition-all duration-150">
          {error ? (
            <span className="text-rose-400 text-lg sm:text-xl font-medium">{error}</span>
          ) : (
            <span className={`text-cyan-300 drop-shadow-[0_0_12px_rgba(6,182,212,0.3)] ${getResultFontSize(result || '0')}`}>
              {result || '0'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
