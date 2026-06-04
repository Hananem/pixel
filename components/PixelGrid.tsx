'use client';

import { useEffect, useRef, useCallback } from 'react';
import { WORDS, FONT } from './pixelFont';
const COLS           = 90;
const CHAR_GAP       = 1;
const PADDING_ROWS   = 1;
const BLOCK_GAP_ROWS = 8;
interface Cell {
  el: HTMLDivElement;
  isLit: boolean;
  litColor: string;
  state: 'off' | 'on';
}

export default function PixelGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef      = useRef<Cell[][]>([]);
  const observerRef  = useRef<IntersectionObserver | null>(null);

  const animateCell = useCallback((cell: Cell, toOn: boolean) => {
    if (toOn && cell.state === 'on') return;
    if (!toOn && cell.state === 'off') return;

    const cls = toOn ? 'flipping-on' : 'flipping-off';
    cell.el.style.setProperty('--lit-color', cell.litColor);
    cell.el.classList.remove('flipping-on', 'flipping-off');
    void cell.el.offsetWidth;
    cell.el.classList.add(cls);
    cell.state = toOn ? 'on' : 'off';

    cell.el.addEventListener(
      'animationend',
      () => {
        cell.el.classList.remove(cls);
        cell.el.style.background = toOn ? cell.litColor : '';
      },
      { once: true }
    );
  }, []);

  const buildGrid = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    container.innerHTML = '';
    gridRef.current = [];

    let totalRows = 0;
    const layouts: {
      chars: string[];
      startRow: number;
      startCol: number;
      color: string;
    }[] = [];
for (const word of WORDS) {
  const chars = [...word.text];
  const colsNeeded = chars.reduce((acc, ch) => {
        const p = FONT[ch] ?? FONT[' '];
        return acc + (p[0].length) + CHAR_GAP;
      }, 0) - CHAR_GAP;

      const startCol = Math.max(0, Math.floor((COLS - colsNeeded) / 2));
      layouts.push({
        chars,
        startRow: totalRows + PADDING_ROWS,
        startCol,
        color: word.color,
      });
      totalRows += PADDING_ROWS + 5 + BLOCK_GAP_ROWS;
    }
    totalRows += PADDING_ROWS;

    const litMap = new Map<string, string>();
    for (const { chars, startRow, startCol, color } of layouts) {
      let colCursor = startCol;
      for (const ch of chars) {
        const pattern = FONT[ch] ?? FONT[' '];
        const cw = pattern[0].length;
        for (let pr = 0; pr < pattern.length; pr++) {
          for (let pc = 0; pc < cw; pc++) {
            if (pattern[pr][pc]) {
              const gc = colCursor + pc;
              if (gc >= 0 && gc < COLS) {
                litMap.set(`${startRow + pr},${gc}`, color);
              }
            }
          }
        }
        colCursor += cw + CHAR_GAP;
      }
    }

    container.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;

    for (let r = 0; r < totalRows; r++) {
      const row: Cell[] = [];
      for (let c = 0; c < COLS; c++) {
        const el       = document.createElement('div');
        el.className   = 'cell';
        el.dataset.row = String(r);
        el.dataset.col = String(c);
        container.appendChild(el);

        const key      = `${r},${c}`;
        const isLit    = litMap.has(key);
        const litColor = litMap.get(key) ?? '#111111';

        row.push({ el, isLit, litColor, state: 'off' });
      }
      gridRef.current.push(row);
    }
  }, []);

  const setupObserver = useCallback(() => {
    observerRef.current?.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el   = entry.target as HTMLDivElement;
          const r    = parseInt(el.dataset.row!);
          const c    = parseInt(el.dataset.col!);
          const cell = gridRef.current[r]?.[c];
          if (!cell?.isLit) continue;

          if (entry.isIntersecting) {
            const delay = c * 6 + Math.random() * 40;
            setTimeout(() => animateCell(cell, true), delay);
          } else {
            setTimeout(() => animateCell(cell, false), Math.random() * 80);
          }
        }
      },
      { threshold: 0, rootMargin: '-10% 0px -10% 0px' }
    );

    for (const row of gridRef.current) {
      for (const cell of row) {
        if (cell.isLit) observerRef.current.observe(cell.el);
      }
    }
  }, [animateCell]);

  useEffect(() => {
    buildGrid();
    setupObserver();
    return () => observerRef.current?.disconnect();
  }, [buildGrid, setupObserver]);

  return (
   <div
      ref={containerRef}
      style={{ display: 'grid', gap: '2px', padding: '2px', width: '100%', direction: 'ltr' }}
      aria-label="pixel flip text"
    />
  );
}