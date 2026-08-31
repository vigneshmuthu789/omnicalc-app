'use client';

import React, { useState } from 'react';
import { calculateLoan, calculateTip } from '../utils/financial';
import { formatNumber } from '../utils/evaluator';

export const FinancialCalculator: React.FC = () => {
  const [tab, setTab] = useState<'loan' | 'tip'>('loan');

  // Loan State
  const [loanPrincipal, setLoanPrincipal] = useState<number>(250000);
  const [loanInterest, setLoanInterest] = useState<number>(6.5);
  const [loanYears, setLoanYears] = useState<number>(30);

  // Tip State
  const [billAmount, setBillAmount] = useState<number>(120);
  const [tipPercent, setTipPercent] = useState<number>(18);
  const [peopleCount, setPeopleCount] = useState<number>(4);

  const loanResult = calculateLoan(loanPrincipal, loanInterest, loanYears);
  const tipResult = calculateTip(billAmount, tipPercent, peopleCount);

  return (
    <div className="w-full flex flex-col gap-5 p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V6m0 12v-2m0 0c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </span>
          Financial Suite
        </h2>

        {/* Sub-tab switcher */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setTab('loan')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              tab === 'loan'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Loan / Mortgage
          </button>
          <button
            onClick={() => setTab('tip')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              tab === 'tip'
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Tip & Bill Splitter
          </button>
        </div>
      </div>

      {tab === 'loan' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Loan Inputs */}
          <div className="flex flex-col gap-4 bg-slate-950/80 p-4 sm:p-5 rounded-xl border border-slate-800">
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 block">
                Loan Amount ($)
              </label>
              <input
                type="number"
                value={loanPrincipal}
                onChange={(e) => setLoanPrincipal(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 block">
                Annual Interest Rate (%): {loanInterest}%
              </label>
              <input
                type="range"
                min="0.1"
                max="25"
                step="0.1"
                value={loanInterest}
                onChange={(e) => setLoanInterest(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 block">
                Term (Years): {loanYears} yrs
              </label>
              <div className="flex gap-2">
                {[15, 20, 30].map((y) => (
                  <button
                    key={y}
                    onClick={() => setLoanYears(y)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold font-mono transition-all ${
                      loanYears === y
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-900 text-slate-400 border border-slate-800 hover:bg-slate-800'
                    }`}
                  >
                    {y} Years
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Loan Results Card */}
          <div className="flex flex-col gap-4 bg-slate-950/90 p-5 rounded-xl border border-cyan-500/30 relative overflow-hidden">
            <div className="text-xs font-bold text-cyan-400 tracking-wider uppercase">
              Payment Breakdown
            </div>
            
            <div>
              <span className="text-xs text-slate-400 block">Monthly Payment</span>
              <span className="text-3xl sm:text-4xl font-bold font-mono text-cyan-300 drop-shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                ${formatNumber(Number(loanResult.monthlyPayment.toFixed(2)))}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800">
              <div>
                <span className="text-xs text-slate-400 block">Total Repayment</span>
                <span className="text-lg font-bold font-mono text-white">
                  ${formatNumber(Number(loanResult.totalPayment.toFixed(2)))}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Total Interest</span>
                <span className="text-lg font-bold font-mono text-rose-400">
                  ${formatNumber(Number(loanResult.totalInterest.toFixed(2)))}
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Tip Inputs */}
          <div className="flex flex-col gap-4 bg-slate-950/80 p-4 sm:p-5 rounded-xl border border-slate-800">
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 block">
                Bill Total ($)
              </label>
              <input
                type="number"
                value={billAmount}
                onChange={(e) => setBillAmount(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 block">
                Tip Percentage (%): {tipPercent}%
              </label>
              <div className="grid grid-cols-4 gap-2 mb-2">
                {[10, 15, 18, 20].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTipPercent(t)}
                    className={`py-1 rounded-lg text-xs font-bold transition-all ${
                      tipPercent === t
                        ? 'bg-cyan-500 text-slate-950'
                        : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}
                  >
                    {t}%
                  </button>
                ))}
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={tipPercent}
                onChange={(e) => setTipPercent(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1 block">
                Split Between: {peopleCount} {peopleCount === 1 ? 'person' : 'people'}
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={peopleCount}
                onChange={(e) => setPeopleCount(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>
          </div>

          {/* Tip Results Card */}
          <div className="flex flex-col gap-4 bg-slate-950/90 p-5 rounded-xl border border-cyan-500/30">
            <div className="text-xs font-bold text-cyan-400 tracking-wider uppercase">
              Split Calculation
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-slate-400 block">Total Tip</span>
                <span className="text-2xl font-bold font-mono text-emerald-400">
                  ${tipResult.tipAmount.toFixed(2)}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Total Bill</span>
                <span className="text-2xl font-bold font-mono text-white">
                  ${tipResult.totalAmount.toFixed(2)}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 bg-cyan-950/20 p-3 rounded-lg border border-cyan-500/20">
              <span className="text-xs text-cyan-400 block font-semibold">
                Per Person Total ({peopleCount} {peopleCount === 1 ? 'person' : 'people'})
              </span>
              <span className="text-3xl font-bold font-mono text-cyan-300">
                ${tipResult.perPersonBill.toFixed(2)}
              </span>
              <span className="text-xs text-slate-400 block mt-0.5">
                (Includes ${tipResult.perPersonTip.toFixed(2)} tip per person)
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
