'use client';

import React, { useState } from 'react';
import { AngleMode } from '../utils/evaluator';

interface KeypadScientificProps {
  onInput: (val: string) => void;
  onClear: () => void;
  onEquals: () => void;
  onToggleSign: () => void;
  angleMode: AngleMode;
  setAngleMode: (mode: AngleMode) => void;
}

export const KeypadScientific: React.FC<KeypadScientificProps> = ({
  onInput,
  onClear,
  onEquals,
  onToggleSign,
  angleMode,
  setAngleMode,
}) => {
  const [isSecondFunc, setIsSecondFunc] = useState(false);

  const btnBase =
    'flex items-center justify-center rounded-xl text-xs sm:text-sm font-semibold font-mono transition-all duration-150 active:scale-95 select-none shadow-md border py-2.5';

  const numBtn = `${btnBase} bg-slate-900/90 text-slate-100 border-slate-800 hover:bg-slate-800 hover:border-slate-700 hover:text-white`;
  const sciBtn = `${btnBase} bg-slate-950/80 text-cyan-400 border-slate-800/80 hover:bg-slate-800 hover:text-cyan-300`;
  const opBtn = `${btnBase} bg-cyan-950/40 text-cyan-400 border-cyan-500/20 hover:bg-cyan-900/60 hover:text-cyan-200`;
  const actionBtn = `${btnBase} bg-rose-950/30 text-rose-400 border-rose-500/20 hover:bg-rose-900/50 hover:text-rose-200`;
  const secondaryToggleBtn = `${btnBase} ${
    isSecondFunc
      ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
      : 'bg-slate-800 text-amber-400 border-slate-700 hover:bg-slate-700'
  }`;
  const equalsBtn = `${btnBase} col-span-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold border-cyan-400/50 hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/25 active:shadow-none`;

  return (
    <div className="grid grid-cols-6 gap-1.5 sm:gap-2 w-full">
      {/* Row 1: Mode & Modifiers */}
      <button onClick={() => setIsSecondFunc(!isSecondFunc)} className={secondaryToggleBtn}>
        {isSecondFunc ? '2nd ▲' : '2nd'}
      </button>
      <button onClick={() => setAngleMode(angleMode === 'DEG' ? 'RAD' : 'DEG')} className={sciBtn}>
        {angleMode}
      </button>
      <button onClick={() => onInput('abs(')} className={sciBtn}>|x|</button>
      <button onClick={() => onInput('fact(')} className={sciBtn}>n!</button>
      <button onClick={() => onInput('(')} className={opBtn}>(</button>
      <button onClick={() => onInput(')')} className={opBtn}>)</button>

      {/* Row 2: Trig Functions */}
      <button
        onClick={() => onInput(isSecondFunc ? 'asin(' : 'sin(')}
        className={sciBtn}
      >
        {isSecondFunc ? 'sin⁻¹' : 'sin'}
      </button>
      <button
        onClick={() => onInput(isSecondFunc ? 'acos(' : 'cos(')}
        className={sciBtn}
      >
        {isSecondFunc ? 'cos⁻¹' : 'cos'}
      </button>
      <button
        onClick={() => onInput(isSecondFunc ? 'atan(' : 'tan(')}
        className={sciBtn}
      >
        {isSecondFunc ? 'tan⁻¹' : 'tan'}
      </button>
      <button onClick={() => onInput('sinh(')} className={sciBtn}>sinh</button>
      <button onClick={() => onInput('cosh(')} className={sciBtn}>cosh</button>
      <button onClick={() => onInput('tanh(')} className={sciBtn}>tanh</button>

      {/* Row 3: Exponent & Logs + Clear */}
      <button onClick={() => onInput('ln(')} className={sciBtn}>ln</button>
      <button onClick={() => onInput('log(')} className={sciBtn}>log₁₀</button>
      <button onClick={() => onInput('log2(')} className={sciBtn}>log₂</button>
      <button onClick={() => onInput('e^(')} className={sciBtn}>eˣ</button>
      <button onClick={onClear} className={actionBtn}>AC</button>
      <button onClick={() => onInput('÷')} className={opBtn}>÷</button>

      {/* Row 4: Powers & Roots + 7 8 9 × */}
      <button onClick={() => onInput('^2')} className={sciBtn}>x²</button>
      <button onClick={() => onInput('^3')} className={sciBtn}>x³</button>
      <button onClick={() => onInput('7')} className={numBtn}>7</button>
      <button onClick={() => onInput('8')} className={numBtn}>8</button>
      <button onClick={() => onInput('9')} className={numBtn}>9</button>
      <button onClick={() => onInput('×')} className={opBtn}>×</button>

      {/* Row 5: Power & Root + 4 5 6 - */}
      <button onClick={() => onInput('^')} className={sciBtn}>xʸ</button>
      <button onClick={() => onInput('sqrt(')} className={sciBtn}>√x</button>
      <button onClick={() => onInput('4')} className={numBtn}>4</button>
      <button onClick={() => onInput('5')} className={numBtn}>5</button>
      <button onClick={() => onInput('6')} className={numBtn}>6</button>
      <button onClick={() => onInput('−')} className={opBtn}>−</button>

      {/* Row 6: Constants + 1 2 3 + */}
      <button onClick={() => onInput('π')} className={sciBtn}>π</button>
      <button onClick={() => onInput('e')} className={sciBtn}>e</button>
      <button onClick={() => onInput('1')} className={numBtn}>1</button>
      <button onClick={() => onInput('2')} className={numBtn}>2</button>
      <button onClick={() => onInput('3')} className={numBtn}>3</button>
      <button onClick={() => onInput('+')} className={opBtn}>+</button>

      {/* Row 7: Sign, 0, ., % and Equals */}
      <button onClick={onToggleSign} className={numBtn}>±</button>
      <button onClick={() => onInput('0')} className={numBtn}>0</button>
      <button onClick={() => onInput('.')} className={numBtn}>.</button>
      <button onClick={() => onInput('%')} className={opBtn}>%</button>
      <button onClick={onEquals} className={equalsBtn}>=</button>
    </div>
  );
};
