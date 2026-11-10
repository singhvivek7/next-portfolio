'use client';

import React, { useMemo } from 'react';

type TokenType =
  | 'comment'
  | 'string'
  | 'keyword'
  | 'type'
  | 'number'
  | 'boolean'
  | 'function'
  | 'operator'
  | 'punctuation'
  | 'plain';

interface Token {
  type: TokenType;
  value: string;
}

const KEYWORDS = new Set([
  'export',
  'import',
  'from',
  'async',
  'await',
  'function',
  'const',
  'let',
  'var',
  'return',
  'if',
  'else',
  'for',
  'while',
  'of',
  'in',
  'class',
  'private',
  'public',
  'protected',
  'new',
  'try',
  'catch',
  'throw',
  'type',
  'interface',
  'extends',
  'implements',
]);

const TYPES = new Set([
  'NextRequest',
  'NextResponse',
  'Promise',
  'Map',
  'Set',
  'Array',
  'Date',
  'Math',
  'Settlement',
  'Browser',
  'Page',
  'BrowserWorkerPool',
  'RankedItem',
  'UserContext',
  'ExecutionPlan',
  'BatchMetrics',
  'HdrHistogram',
  'string',
  'number',
  'boolean',
  'void',
  'unknown',
]);

const BOOLEANS = new Set(['true', 'false', 'null', 'undefined']);

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Single-line comment
    if (ch === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // Strings and template literals
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch;
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ type: 'string', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Whitespace
    if (/\s/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /\s/.test(line[j])) j++;
      tokens.push({ type: 'plain', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[0-9._]/.test(line[j])) j++;
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers, keywords, types, functions
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[a-zA-Z0-9_$]/.test(line[j])) j++;
      const word = line.slice(i, j);

      if (KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', value: word });
      } else if (BOOLEANS.has(word)) {
        tokens.push({ type: 'boolean', value: word });
      } else if (TYPES.has(word)) {
        tokens.push({ type: 'type', value: word });
      } else {
        // Check if followed by '(' (function call / declaration)
        let k = j;
        while (k < line.length && line[k] === ' ') k++;
        if (line[k] === '(') {
          tokens.push({ type: 'function', value: word });
        } else {
          tokens.push({ type: 'plain', value: word });
        }
      }

      i = j;
      continue;
    }

    // Operators
    if (/[=<>!+\-*/&|?:]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[=<>!+\-*/&|?:]/.test(line[j])) j++;
      tokens.push({ type: 'operator', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Punctuation
    if (/[{}()[\].,;]/.test(ch)) {
      tokens.push({ type: 'punctuation', value: ch });
      i++;
      continue;
    }

    tokens.push({ type: 'plain', value: ch });
    i++;
  }

  return tokens;
}

export function HighlightedCode({ code }: { code: string }) {
  const tokenizedLines = useMemo(() => {
    return code.split('\n').map((line) => tokenizeLine(line));
  }, [code]);

  return (
    <div className="highlighted-code-wrap">
      {tokenizedLines.map((tokens, lineIdx) => (
        <div key={lineIdx} className="code-line">
          <span className="line-num" aria-hidden="true">
            {String(lineIdx + 1).padStart(2, '0')}
          </span>
          <span className="line-content">
            {tokens.length === 0 ? (
              '\u00A0'
            ) : (
              tokens.map((tok, tokIdx) => (
                <span key={tokIdx} className={`tok-${tok.type}`}>
                  {tok.value}
                </span>
              ))
            )}
          </span>
        </div>
      ))}

      <style jsx>{`
        .highlighted-code-wrap {
          display: flex;
          flex-direction: column;
          font-family: var(--mono, monospace);
          font-size: 0.82rem;
          line-height: 1.65;
          width: 100%;
        }

        .code-line {
          display: flex;
          align-items: flex-start;
          padding: 0 0.25rem;
          border-radius: 2px;
          transition: background 0.15s ease;
        }

        .code-line:hover {
          background: rgba(255, 106, 0, 0.04);
        }

        .line-num {
          user-select: none;
          -webkit-user-select: none;
          color: var(--code-line-num);
          min-width: 2.25rem;
          padding-right: 1rem;
          text-align: right;
          font-size: 0.72rem;
          line-height: 1.85;
          flex-shrink: 0;
        }

        .line-content {
          white-space: pre;
          color: var(--code-fg);
        }

        /* Syntax Highlighting Token Colors (Dark & Light Theme Adaptive) */
        .tok-comment {
          color: var(--tok-comment);
          font-style: italic;
        }

        .tok-keyword {
          color: var(--tok-keyword);
          font-weight: 600;
        }

        .tok-type {
          color: var(--tok-type);
        }

        .tok-string {
          color: var(--tok-string);
        }

        .tok-number,
        .tok-boolean {
          color: var(--tok-number);
        }

        .tok-function {
          color: var(--tok-function);
        }

        .tok-operator {
          color: var(--tok-operator);
        }

        .tok-punctuation {
          color: var(--tok-punctuation);
        }

        .tok-plain {
          color: var(--code-fg);
        }
      `}</style>
    </div>
  );
}

export default HighlightedCode;

