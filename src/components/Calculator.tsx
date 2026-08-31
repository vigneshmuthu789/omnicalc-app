'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Header, CalcMode } from './Header';
import { Display } from './Display';
import { KeypadStandard } from './KeypadStandard';
import { KeypadScientific } from './KeypadScientific';
import { UnitConverter } from './UnitConverter';
import { GraphingCalculator } from './GraphingCalculator';
import { FinancialCalculator } from './FinancialCalculator';
import { HistorySidebar, HistoryItem } from './HistorySidebar';
import { evaluateExpression, formatNumber, AngleMode } from '../utils/evaluator';
import { soundFx } from '../utils/audio';

export const Calculator: React.FC = () => {
  const [mode, setMode] = useState<CalcMode>('standard');
  const [angleMode, setAngleMode] = useState<AngleMode>('DEG');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [expression, setExpression] = useState<string>('');
  const [result, setResult] = useState<string>('0');
  const [error, setError] = useState<string | null>(null);
  const [memoryValue, setMemoryValue] = useState<number | null>(null);

  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // Sync soundFx toggle state
  useEffect(() => {
    soundFx.enabled = soundEnabled;
  }, [soundEnabled]);

  // Live expression preview evaluation
  useEffect(() => {
    if (!expression || expression.trim() === '') {
      setResult('0');
      setError(null);
      return;
    }
    const evalRes = evaluateExpression(expression, angleMode);
    if (evalRes.error) {
      setError(null); // Keep error hidden until user presses Equals or invalid input
    } else if (evalRes.value !== null) {
      setResult(formatNumber(evalRes.value));
      setError(null);
    }
  }, [expression, angleMode]);

  const handleInput = useCallback((val: string) => {
    soundFx.playClick(600, 0.03);
    setExpression((prev) => {
      // If expression was zero or reset, replace if operator not starting
      if (prev === '0' && !['+', '×', '÷', '-', '%', '^'].includes(val)) {
        return val;
      }
      return prev + val;
    });
  }, []);

  const handleClear = useCallback(() => {
    soundFx.playClear();
    setExpression('');
    setResult('0');
    setError(null);
  }, []);

  const handleBackspace = useCallback(() => {
    soundFx.playClick(450, 0.03);
    setExpression((prev) => {
      if (prev.length <= 1) return '';
      return prev.slice(0, -1);
    });
  }, []);

  const handleEquals = useCallback(() => {
    if (!expression) return;
    const evalRes = evaluateExpression(expression, angleMode);
    if (evalRes.error) {
      setError(evalRes.error);
      soundFx.playClick(250, 0.06, 'sawtooth');
    } else if (evalRes.value !== null) {
      const formatted = formatNumber(evalRes.value);
      setResult(formatted);
      setError(null);
      soundFx.playEquals();

      // Push to history
      const newItem: HistoryItem = {
        id: Date.now().toString(),
        expression: expression,
        result: formatted,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setHistory((prev) => [newItem, ...prev]);
      setExpression(formatted);
    }
  }, [expression, angleMode]);

  const handleToggleSign = useCallback(() => {
    soundFx.playClick(500, 0.03);
    setExpression((prev) => {
      if (!prev) return '-';
      if (prev.startsWith('-')) return prev.slice(1);
      return '-' + prev;
    });
  }, []);

  // Memory Handlers
  const handleMemoryClear = useCallback(() => {
    soundFx.playClick(350, 0.04);
    setMemoryValue(null);
  }, []);

  const handleMemoryRecall = useCallback(() => {
    soundFx.playClick(600, 0.03);
    if (memoryValue !== null) {
      setExpression((prev) => prev + memoryValue.toString());
    }
  }, [memoryValue]);

  const handleMemoryStore = useCallback(() => {
    soundFx.playClick(500, 0.04);
    const evalRes = evaluateExpression(expression || result, angleMode);
    if (evalRes.value !== null) {
      setMemoryValue(evalRes.value);
    }
  }, [expression, result, angleMode]);

  const handleMemoryAdd = useCallback(() => {
    soundFx.playClick(550, 0.04);
    const evalRes = evaluateExpression(expression || result, angleMode);
    if (evalRes.value !== null) {
      setMemoryValue((prev) => (prev || 0) + evalRes.value!);
    }
  }, [expression, result, angleMode]);

  const handleMemorySubtract = useCallback(() => {
    soundFx.playClick(550, 0.04);
    const evalRes = evaluateExpression(expression || result, angleMode);
    if (evalRes.value !== null) {
      setMemoryValue((prev) => (prev || 0) - evalRes.value!);
    }
  }, [expression, result, angleMode]);

  // Physical Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture when typing in text inputs (e.g. unit converter or graphing input)
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }

      if (e.key >= '0' && e.key <= '9') {
        handleInput(e.key);
      } else if (e.key === '.') {
        handleInput('.');
      } else if (e.key === '+') {
        handleInput('+');
      } else if (e.key === '-') {
        handleInput('−');
      } else if (e.key === '*') {
        handleInput('×');
      } else if (e.key === '/') {
        e.preventDefault();
        handleInput('÷');
      } else if (e.key === '%') {
        handleInput('%');
      } else if (e.key === '(' || e.key === ')') {
        handleInput(e.key);
      } else if (e.key === '^') {
        handleInput('^');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleEquals();
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Escape') {
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleInput, handleEquals, handleBackspace, handleClear]);

  const handleSelectHistory = (item: HistoryItem) => {
    setExpression(item.result);
    setIsHistoryOpen(false);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col font-sans relative selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden">
      {/* Background Ambient Radial Glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Top Header */}
      <Header
        mode={mode}
        setMode={setMode}
        angleMode={angleMode}
        setAngleMode={setAngleMode}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        toggleHistory={() => setIsHistoryOpen(true)}
        historyCount={history.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-6 flex flex-col items-center justify-center z-10">
        <div className="w-full flex flex-col items-center">
          {mode === 'standard' && (
            <div className="w-full max-w-md flex flex-col gap-4">
              <Display
                expression={expression}
                result={result}
                error={error}
                memoryValue={memoryValue}
                onBackspace={handleBackspace}
                onClear={handleClear}
              />
              <KeypadStandard
                onInput={handleInput}
                onClear={handleClear}
                onClearEntry={() => setExpression('')}
                onEquals={handleEquals}
                onToggleSign={handleToggleSign}
                onMemoryClear={handleMemoryClear}
                onMemoryRecall={handleMemoryRecall}
                onMemoryStore={handleMemoryStore}
                onMemoryAdd={handleMemoryAdd}
                onMemorySubtract={handleMemorySubtract}
              />
            </div>
          )}

          {mode === 'scientific' && (
            <div className="w-full max-w-2xl flex flex-col gap-4">
              <Display
                expression={expression}
                result={result}
                error={error}
                memoryValue={memoryValue}
                onBackspace={handleBackspace}
                onClear={handleClear}
              />
              <KeypadScientific
                onInput={handleInput}
                onClear={handleClear}
                onEquals={handleEquals}
                onToggleSign={handleToggleSign}
                angleMode={angleMode}
                setAngleMode={setAngleMode}
              />
            </div>
          )}

          {mode === 'converter' && <UnitConverter />}

          {mode === 'graphing' && <GraphingCalculator />}

          {mode === 'financial' && <FinancialCalculator />}
        </div>
      </main>

      {/* History Slide-over Drawer */}
      <HistorySidebar
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectHistory={handleSelectHistory}
        onClearHistory={() => setHistory([])}
      />

      {/* Footer */}
      <footer className="w-full py-3 text-center text-xs text-slate-500 border-t border-slate-900 z-10">
        OmniCalc Smart Suite • Next.js & React 19 • Designed for Speed & Precision
      </footer>
    </div>
  );
};
