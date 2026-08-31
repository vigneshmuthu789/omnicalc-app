'use client';

import React from 'react';

interface KeypadStandardProps {
  onInput: (val: string) => void;
  onClear: () => void;
  onClearEntry: () => void;
  onEquals: () => void;
  onToggleSign: () => void;
  onMemoryStore: () => void;
  onMemoryRecall: () => void;
  onMemoryClear: () => void;
  onMemoryAdd: () => void;
  onMemorySubtract: () => void;
}

export const KeypadStandard: React.FC<KeypadStandardProps> = ({
  onInput,
  onClear,
  onClearEntry,
  onEquals,
  onToggleSign,
  onMemoryStore,
  onMemoryRecall,
  onMemoryClear,
  onMemoryAdd,
  onMemorySubtract,
}) => {
  const btnBase =
    'flex items-center justify-center rounded-xl text-base sm:text-lg font-semibold font-mono transition-all duration-150 active:scale-95 select-none shadow-md border';

  const numBtn = `${btnBase} bg-slate-900/90 text-slate-100 border-slate-800 hover:bg-slate-800 hover:border-slate-700 hover:text-white`;
  const opBtn = `${btnBase} bg-cyan-950/40 text-cyan-400 border-cyan-500/20 hover:bg-cyan-900/60 hover:text-cyan-200 hover:border-cyan-500/40`;
  const actionBtn = `${btnBase} bg-rose-950/30 text-rose-400 border-rose-500/20 hover:bg-rose-900/50 hover:text-rose-200`;
  const memBtn = `${btnBase} text-xs bg-indigo-950/30 text-indigo-300 border-indigo-500/20 hover:bg-indigo-900/50`;
  const equalsBtn = `${btnBase} col-span-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold border-cyan-400/50 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/25 active:shadow-none`;

  return (
    <div className="grid grid-cols-5 gap-2 w-full">
      {/* Memory Row */}
      <button onClick={onMemoryClear} className={memBtn}>MC</button>
      <button onClick={onMemoryRecall} className={memBtn}>MR</button>
      <button onClick={onMemoryAdd} className={memBtn}>M+</button>
      <button onClick={onMemorySubtract} className={memBtn}>M-</button>
      <button onClick={onMemoryStore} className={memBtn}>MS</button>

      {/* Row 2 */}
      <button onClick={onClear} className={actionBtn}>AC</button>
      <button onClick={() => onInput('(')} className={opBtn}>(</button>
      <button onClick={() => onInput(')')} className={opBtn}>)</button>
      <button onClick={() => onInput('%')} className={opBtn}>%</button>
      <button onClick={() => onInput('÷')} className={opBtn}>÷</button>

      {/* Row 3 */}
      <button onClick={() => onInput('7')} className={numBtn}>7</button>
      <button onClick={() => onInput('8')} className={numBtn}>8</button>
      <button onClick={() => onInput('9')} className={numBtn}>9</button>
      <button onClick={() => onInput('×')} className={opBtn}>×</button>
      <button onClick={() => onInput('√(')} className={opBtn}>√</button>

      {/* Row 4 */}
      <button onClick={() => onInput('4')} className={numBtn}>4</button>
      <button onClick={() => onInput('5')} className={numBtn}>5</button>
      <button onClick={() => onInput('6')} className={numBtn}>6</button>
      <button onClick={() => onInput('−')} className={opBtn}>−</button>
      <button onClick={() => onInput('^2')} className={opBtn}>x²</button>

      {/* Row 5 */}
      <button onClick={() => onInput('1')} className={numBtn}>1</button>
      <button onClick={() => onInput('2')} className={numBtn}>2</button>
      <button onClick={() => onInput('3')} className={numBtn}>3</button>
      <button onClick={() => onInput('+')} className={opBtn}>+</button>
      <button onClick={() => onInput('^')} className={opBtn}>xʸ</button>

      {/* Row 6 */}
      <button onClick={onToggleSign} className={numBtn}>±</button>
      <button onClick={() => onInput('0')} className={numBtn}>0</button>
      <button onClick={() => onInput('.')} className={numBtn}>.</button>
      <button onClick={onEquals} className={equalsBtn}>=</button>
    </div>
  );
};
