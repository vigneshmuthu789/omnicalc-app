'use client';

import React, { useState } from 'react';
import { UNIT_DATA, UnitCategory, convertUnits } from '../utils/units';

export const UnitConverter: React.FC = () => {
  const [category, setCategory] = useState<UnitCategory>('length');
  const [inputValue, setInputValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<string>(UNIT_DATA['length'].units[0].id);
  const [toUnit, setToUnit] = useState<string>(UNIT_DATA['length'].units[1].id);
  const [copied, setCopied] = useState(false);

  const categories = Object.keys(UNIT_DATA) as UnitCategory[];
  const currentCategoryData = UNIT_DATA[category];

  const handleCategoryChange = (newCat: UnitCategory) => {
    setCategory(newCat);
    const catUnits = UNIT_DATA[newCat].units;
    setFromUnit(catUnits[0].id);
    setToUnit(catUnits[1]?.id || catUnits[0].id);
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const numValue = parseFloat(inputValue) || 0;
  const convertedResult = convertUnits(numValue, fromUnit, toUnit, category);

  const fromUnitObj = currentCategoryData.units.find(u => u.id === fromUnit);
  const toUnitObj = currentCategoryData.units.find(u => u.id === toUnit);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${convertedResult} ${toUnitObj?.symbol || ''}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="w-full flex flex-col gap-5 p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </span>
          Unit Converter
        </h2>
        {copied && (
          <span className="text-xs text-emerald-400 font-semibold animate-pulse">
            Copied!
          </span>
        )}
      </div>

      {/* Category Pills Selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isActive = category === cat;
          return (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20 scale-[1.02]'
                  : 'bg-slate-950/80 text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {UNIT_DATA[cat].name}
            </button>
          );
        })}
      </div>

      {/* Converter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-7 gap-3 items-center">
        {/* From Side */}
        <div className="md:col-span-3 flex flex-col gap-2 bg-slate-950/80 p-4 rounded-xl border border-slate-800">
          <label className="text-xs font-semibold text-slate-400">From</label>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter value"
            className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-white font-mono text-xl focus:outline-none focus:border-cyan-500"
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:border-cyan-500"
          >
            {currentCategoryData.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.symbol})
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="md:col-span-1 flex justify-center">
          <button
            onClick={handleSwap}
            className="p-3 rounded-full bg-slate-800 border border-slate-700 text-cyan-400 hover:bg-slate-700 hover:scale-110 active:scale-95 transition-all shadow-md"
            title="Swap Units"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </button>
        </div>

        {/* To Side */}
        <div className="md:col-span-3 flex flex-col gap-2 bg-slate-950/80 p-4 rounded-xl border border-slate-800 relative group">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-400">To (Result)</label>
            <button
              onClick={handleCopy}
              className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </button>
          </div>
          <div className="w-full bg-slate-900/90 border border-cyan-500/30 rounded-lg px-3 py-2 text-cyan-300 font-mono text-xl font-bold truncate">
            {convertedResult} <span className="text-sm font-normal text-slate-400">{toUnitObj?.symbol}</span>
          </div>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-slate-200 text-sm focus:outline-none focus:border-cyan-500"
          >
            {currentCategoryData.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
