'use client';

import React, { useState, useEffect, useRef } from 'react';
import { evaluateExpression } from '../utils/evaluator';

export const GraphingCalculator: React.FC = () => {
  const [expression, setExpression] = useState<string>('sin(x)');
  const [zoom, setZoom] = useState<number>(30); // pixels per unit
  const [offsetX, setOffsetX] = useState<number>(0);
  const [offsetY, setOffsetY] = useState<number>(0);
  const [hoverCoord, setHoverCoord] = useState<{ x: number; y: number } | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const presets = ['sin(x)', 'cos(x)', 'tan(x)', 'x^2 - 4', 'x^3 - 3*x', 'sqrt(x)', '2*x + 1', 'abs(x)'];

  // Draw Graph Function
  const renderGraph = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2 + offsetX;
    const centerY = height / 2 + offsetY;

    // Clear background
    ctx.fillStyle = '#020617'; // slate-950
    ctx.fillRect(0, 0, width, height);

    // Draw Grid lines
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#1e293b'; // slate-800
    ctx.font = '10px monospace';
    ctx.fillStyle = '#64748b'; // slate-500

    const step = zoom;
    
    // Vertical grid lines
    const startX = centerX % step;
    for (let x = startX; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();

      // Axis numeric label
      const valX = ((x - centerX) / zoom).toFixed(1);
      if (Math.abs(x - centerX) > 5) {
        ctx.fillText(valX, x + 2, centerY + 12);
      }
    }

    // Horizontal grid lines
    const startY = centerY % step;
    for (let y = startY; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();

      const valY = ((centerY - y) / zoom).toFixed(1);
      if (Math.abs(y - centerY) > 5) {
        ctx.fillText(valY, centerX + 4, y - 2);
      }
    }

    // Main X and Y axes
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#475569'; // slate-600

    // X Axis
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);
    ctx.stroke();

    // Y Axis
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);
    ctx.stroke();

    // Plot Function Curve y = f(x)
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#06b6d4'; // cyan-500
    ctx.shadowColor = 'rgba(6, 182, 212, 0.5)';
    ctx.shadowBlur = 8;
    ctx.beginPath();

    let isFirst = true;
    let hasError = false;

    for (let px = 0; px <= width; px += 2) {
      const mathX = (px - centerX) / zoom;
      // Replace x in expression
      const exprWithX = expression.replace(/\bx\b/g, `(${mathX})`);
      const evalRes = evaluateExpression(exprWithX, 'RAD');

      if (evalRes.error || evalRes.value === null || !isFinite(evalRes.value)) {
        isFirst = true;
        if (!hasError) hasError = true;
        continue;
      }

      const mathY = evalRes.value;
      const py = centerY - mathY * zoom;

      // Handle clipping / canvas bound breaks
      if (py < -500 || py > height + 500) {
        isFirst = true;
        continue;
      }

      if (isFirst) {
        ctx.moveTo(px, py);
        isFirst = false;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
    ctx.shadowBlur = 0; // reset glow

    setEvalError(hasError && isFirst ? 'Invalid function expression' : null);
  };

  // Resize canvas dynamically
  useEffect(() => {
    const handleResize = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (container && canvas) {
        canvas.width = container.clientWidth;
        canvas.height = 360;
        renderGraph();
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [expression, zoom, offsetX, offsetY]);

  // Drag & Mouse Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    dragStartRef.current = { x: e.clientX - offsetX, y: e.clientY - offsetY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (isDraggingRef.current) {
      setOffsetX(e.clientX - dragStartRef.current.x);
      setOffsetY(e.clientY - dragStartRef.current.y);
    } else {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2 + offsetX;
      const centerY = height / 2 + offsetY;

      const mathX = (px - centerX) / zoom;
      const exprWithX = expression.replace(/\bx\b/g, `(${mathX})`);
      const evalRes = evaluateExpression(exprWithX, 'RAD');

      if (evalRes.value !== null && isFinite(evalRes.value)) {
        setHoverCoord({ x: Number(mathX.toFixed(2)), y: Number(evalRes.value.toFixed(2)) });
      } else {
        setHoverCoord(null);
      }
    }
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="w-full flex flex-col gap-4 p-4 sm:p-6 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4v16" />
            </svg>
          </span>
          2D Function Plotter
        </h2>

        {/* Zoom & Reset Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setZoom((z) => Math.min(z * 1.3, 200))}
            className="px-2.5 py-1 bg-slate-800 border border-slate-700 rounded-lg text-cyan-400 text-sm font-bold hover:bg-slate-700"
            title="Zoom In"
          >
            +
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(z / 1.3, 5))}
            className="px-2.5 py-1 bg-slate-800 border border-slate-700 rounded-lg text-cyan-400 text-sm font-bold hover:bg-slate-700"
            title="Zoom Out"
          >
            −
          </button>
          <button
            onClick={() => {
              setZoom(30);
              setOffsetX(0);
              setOffsetY(0);
            }}
            className="px-2.5 py-1 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-xs hover:bg-slate-700"
          >
            Reset View
          </button>
        </div>
      </div>

      {/* Function Input Box */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="text-cyan-400 font-mono font-bold text-lg">y = f(x) =</span>
          <input
            type="text"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            placeholder="e.g. sin(x), x^2 - 4"
            className="flex-1 bg-slate-950 border border-slate-700/80 rounded-xl px-4 py-2.5 text-white font-mono text-base focus:outline-none focus:border-cyan-500 shadow-inner"
          />
        </div>
        {evalError && <p className="text-xs text-rose-400 font-mono">{evalError}</p>}
      </div>

      {/* Quick Presets */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs text-slate-400 font-medium mr-1">Presets:</span>
        {presets.map((p) => (
          <button
            key={p}
            onClick={() => setExpression(p)}
            className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-950 border border-slate-800 text-cyan-300 hover:bg-slate-800 hover:border-cyan-500/40 transition-colors"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Canvas Viewport */}
      <div
        ref={containerRef}
        className="w-full relative rounded-xl overflow-hidden border border-slate-800 cursor-grab active:cursor-grabbing bg-slate-950"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <canvas ref={canvasRef} className="block w-full" />

        {/* Hover Coordinate Badge */}
        {hoverCoord && (
          <div className="absolute top-3 right-3 bg-slate-900/90 border border-cyan-500/30 px-3 py-1.5 rounded-lg text-xs font-mono text-cyan-300 backdrop-blur shadow-md">
            x: <span className="text-white font-bold">{hoverCoord.x}</span>, y:{' '}
            <span className="text-white font-bold">{hoverCoord.y}</span>
          </div>
        )}
      </div>
    </div>
  );
};
