export type AngleMode = 'DEG' | 'RAD';

export interface EvalResult {
  value: number | null;
  error: string | null;
}

// Factorial helper
function factorial(n: number): number {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  if (!Number.isInteger(n)) {
    // Gamma function approximation for non-integers or simple fallback
    return NaN;
  }
  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
    if (res > 1e15) return Infinity;
  }
  return res;
}

export function evaluateExpression(expression: string, angleMode: AngleMode = 'DEG'): EvalResult {
  try {
    if (!expression || expression.trim() === '') {
      return { value: 0, error: null };
    }

    // Clean up input symbols
    let sanitized = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, 'Math.PI')
      .replace(/\be\b/g, 'Math.E')
      .replace(/√\(/g, 'sqrt(')
      .replace(/√(\d+(\.\d+)?)/g, 'sqrt($1)');

    // Tokenization and mathematical parsing
    // Pre-process implicit multiplication: e.g., 2(3) -> 2*(3), 2Math.PI -> 2*Math.PI
    sanitized = sanitized.replace(/(\d)(\()/g, '$1*$2');
    sanitized = sanitized.replace(/(\))(\d)/g, '$1*$2');
    sanitized = sanitized.replace(/(\))(\()/g, '$1*$2');
    sanitized = sanitized.replace(/(\d)(Math\.PI|Math\.E)/g, '$1*$2');

    // Replace functions with angle conversion awareness
    const isDeg = angleMode === 'DEG';
    const toRad = (val: number) => (isDeg ? (val * Math.PI) / 180 : val);
    const toDegResult = (val: number) => (isDeg ? (val * 180) / Math.PI : val);

    // Context environment for execution
    const scope: Record<string, any> = {
      sin: (x: number) => Math.sin(toRad(x)),
      cos: (x: number) => Math.cos(toRad(x)),
      tan: (x: number) => Math.tan(toRad(x)),
      asin: (x: number) => toDegResult(Math.asin(x)),
      acos: (x: number) => toDegResult(Math.acos(x)),
      atan: (x: number) => toDegResult(Math.atan(x)),
      sinh: (x: number) => Math.sinh(x),
      cosh: (x: number) => Math.cosh(x),
      tanh: (x: number) => Math.tanh(x),
      log: (x: number) => Math.log10(x),
      ln: (x: number) => Math.log(x),
      log2: (x: number) => Math.log2(x),
      sqrt: (x: number) => Math.sqrt(x),
      abs: (x: number) => Math.abs(x),
      fact: (x: number) => factorial(x),
      pi: Math.PI,
      e: Math.E,
      Math: Math,
    };

    // Handle factorial syntax: num! -> fact(num)
    sanitized = sanitized.replace(/(\d+|\([^)]+\))!/g, 'fact($1)');

    // Power operator ^ -> **
    sanitized = sanitized.replace(/\^/g, '**');

    // Validate characters to prevent code injection
    const validCharsRegex = /^[0-9+\-*/%().,\s^!a-zA-Z_]+$/;
    if (!validCharsRegex.test(sanitized)) {
      return { value: null, error: 'Invalid characters in expression' };
    }

    // Function evaluation using a safe Function constructor with limited scope
    const keys = Object.keys(scope);
    const values = Object.values(scope);
    const func = new Function(...keys, `"use strict"; return (${sanitized});`);
    const val = func(...values);

    if (typeof val !== 'number' || isNaN(val)) {
      return { value: null, error: 'Result is undefined' };
    }
    if (!isFinite(val)) {
      return { value: null, error: 'Cannot divide by zero / Overflow' };
    }

    // Rounding floating point inaccuracies (e.g. 0.1 + 0.2 = 0.30000000000000004)
    const precision = 12;
    const rounded = Number(Math.round(Number(val + 'e' + precision)) + 'e-' + precision);

    return { value: rounded, error: null };
  } catch (err: any) {
    return { value: null, error: 'Syntax Error' };
  }
}

export function formatNumber(val: number): string {
  if (isNaN(val)) return 'Error';
  if (!isFinite(val)) return 'Infinity';
  
  // Format huge or microscopic numbers using exponential notation
  if (Math.abs(val) > 1e12 || (Math.abs(val) < 1e-6 && val !== 0)) {
    return val.toExponential(6).replace(/\.?0+e/, 'e');
  }

  // Format standard numbers with standard locale grouping
  const parts = val.toString().split('.');
  const intPart = parseInt(parts[0], 10).toLocaleString('en-US');
  if (parts.length > 1) {
    return `${intPart}.${parts[1]}`;
  }
  return intPart;
}
