import React from 'react';
import type { VisualSpec } from '../types/iq';

interface PuzzleVisualProps {
  spec: VisualSpec;
  compact?: boolean;
}

function ShapeDotsCell({
  shape,
  dots,
}: {
  shape: 'circle' | 'triangle' | 'square';
  dots: number;
}) {
  const dotOffsets: Record<number, Array<[number, number]>> = {
    1: [[32, 32]],
    2: [
      [25, 32],
      [39, 32],
    ],
    3: [
      [23, 35],
      [32, 25],
      [41, 35],
    ],
  };

  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      {shape === 'circle' && (
        <circle
          cx="32"
          cy="32"
          r="22"
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.4"
        />
      )}
      {shape === 'square' && (
        <rect
          x="11"
          y="11"
          width="42"
          height="42"
          rx="3"
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.4"
        />
      )}
      {shape === 'triangle' && (
        <polygon
          points="32,9 55,51 9,51"
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}
      {(dotOffsets[dots] || []).map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={shape === 'triangle' ? cy + 4 : cy}
          r="3.2"
          fill="#1d4ed8"
        />
      ))}
    </svg>
  );
}

function ArrowCell({ angle }: { angle: number }) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      <g transform={`rotate(${angle} 32 32)`}>
        <line
          x1="32"
          y1="50"
          x2="32"
          y2="16"
          stroke="#0f172a"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <polyline
          points="21,26 32,14 43,26"
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function XorCell({ cells }: { cells: [boolean, boolean, boolean, boolean] }) {
  const coords = [
    [10, 10],
    [34, 10],
    [10, 34],
    [34, 34],
  ];
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      {coords.map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="20"
          height="20"
          rx="2"
          fill={cells[i] ? '#1d4ed8' : '#f1f5f9'}
          stroke="#334155"
          strokeWidth="1.8"
        />
      ))}
    </svg>
  );
}

function PolygonShape({ sides, filled }: { sides: number; filled: boolean }) {
  const cx = 32;
  const cy = 32;
  const r = 22;
  const points = Array.from({ length: sides }, (_, i) => {
    const theta = ((2 * Math.PI) / sides) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(theta)).toFixed(1)},${(
      cy +
      r * Math.sin(theta)
    ).toFixed(1)}`;
  }).join(' ');

  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      <polygon
        points={points}
        fill={filled ? '#1d4ed8' : 'none'}
        stroke="#0f172a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BarsCell({ v, h }: { v: number; h: number }) {
  const vPositions = v === 1 ? [32] : v === 2 ? [24, 40] : [20, 32, 44];
  const hPositions = h === 0 ? [] : h === 1 ? [32] : [24, 40];

  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      <rect
        x="8"
        y="8"
        width="48"
        height="48"
        rx="4"
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="1.5"
      />
      {vPositions.map((x, idx) => (
        <line
          key={`v-${idx}`}
          x1={x}
          y1="14"
          x2={x}
          y2="50"
          stroke="#0f172a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ))}
      {hPositions.map((y, idx) => (
        <line
          key={`h-${idx}`}
          x1="14"
          y1={y}
          x2="50"
          y2={y}
          stroke="#1d4ed8"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

function NestedCell({
  outer,
  outerFilled,
  inner,
  innerFilled,
}: {
  outer: 'triangle' | 'diamond' | 'square';
  outerFilled: boolean;
  inner: 'diamond' | 'triangle' | 'circle';
  innerFilled: boolean;
}) {
  const renderOuter = () => {
    if (outer === 'square') {
      return (
        <rect
          x="10"
          y="10"
          width="44"
          height="44"
          rx="2"
          fill={outerFilled ? '#1d4ed8' : 'none'}
          stroke="#0f172a"
          strokeWidth="2.4"
        />
      );
    }
    if (outer === 'diamond') {
      return (
        <polygon
          points="32,7 57,32 32,57 7,32"
          fill={outerFilled ? '#1d4ed8' : 'none'}
          stroke="#0f172a"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      );
    }
    return (
      <polygon
        points="32,8 56,52 8,52"
        fill={outerFilled ? '#1d4ed8' : 'none'}
        stroke="#0f172a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    );
  };

  const renderInner = () => {
    const stroke = outerFilled ? '#ffffff' : '#0f172a';
    const fill = innerFilled ? '#1d4ed8' : outerFilled ? '#ffffff' : 'none';

    if (inner === 'circle') {
      return (
        <circle
          cx="32"
          cy="32"
          r="9"
          fill={innerFilled ? '#1d4ed8' : '#ffffff'}
          stroke={stroke}
          strokeWidth="2.2"
        />
      );
    }
    if (inner === 'triangle') {
      return (
        <polygon
          points="32,22 42,41 22,41"
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      );
    }
    return (
      <polygon
        points="32,27 41,37 32,47 23,37"
        fill={innerFilled ? '#1d4ed8' : '#ffffff'}
        stroke={outerFilled ? '#0f172a' : stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    );
  };

  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      {renderOuter()}
      {renderInner()}
    </svg>
  );
}

function QuestionMarkCell() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-blue-50/70 border border-dashed border-blue-400 rounded-md">
      <span className="font-mono text-xl font-semibold text-blue-700">?</span>
    </div>
  );
}

function MatrixGrid({ cells }: { cells: React.ReactNode[] }) {
  return (
    <div className="inline-grid grid-cols-3 gap-2 p-3 bg-white border border-slate-200 rounded-xl">
      {cells.map((cell, i) => (
        <div
          key={i}
          className="w-16 h-16 sm:w-20 sm:h-20 p-1.5 bg-slate-50/70 border border-slate-200 rounded-lg flex items-center justify-center"
        >
          {cell}
        </div>
      ))}
    </div>
  );
}

function MirrorFlagGlyph({
  flipX,
  flipY,
  dotPos,
}: {
  flipX: boolean;
  flipY: boolean;
  dotPos: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const dotCoords = {
    'top-left': [16, 16],
    'top-right': [48, 16],
    'bottom-left': [16, 48],
    'bottom-right': [48, 48],
  }[dotPos];

  const tx = flipX ? 'translate(64, 0) scale(-1, 1)' : '';
  const ty = flipY ? 'translate(0, 64) scale(1, -1)' : '';

  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      <g transform={`${tx} ${ty}`}>
        <path
          d="M20 12 L20 52 M20 14 L46 22 L20 30"
          fill="#dbeafe"
          stroke="#0f172a"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="20"
          y1="52"
          x2="34"
          y2="52"
          stroke="#0f172a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
      <circle cx={dotCoords[0]} cy={dotCoords[1]} r="4" fill="#1d4ed8" />
    </svg>
  );
}

function RotateLGlyph({
  angle,
  mirrored = false,
}: {
  angle: number;
  mirrored?: boolean;
}) {
  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      <g
        transform={`rotate(${angle} 32 32) ${
          mirrored ? 'translate(64, 0) scale(-1, 1)' : ''
        }`}
      >
        <polyline
          points="20,16 20,46 44,46"
          fill="none"
          stroke="#0f172a"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="16" r="5" fill="#1d4ed8" />
        <rect x="40" y="42" width="8" height="8" rx="1.5" fill="#0f172a" />
      </g>
    </svg>
  );
}

function PaperHolesGlyph({
  pattern,
}: {
  pattern: 'four-center' | 'two-top' | 'two-left' | 'one-center';
}) {
  const holes: Array<[number, number]> =
    pattern === 'four-center'
      ? [
          [20, 20],
          [44, 20],
          [20, 44],
          [44, 44],
        ]
      : pattern === 'two-top'
        ? [
            [20, 20],
            [44, 20],
          ]
        : pattern === 'two-left'
          ? [
              [20, 20],
              [20, 44],
            ]
          : [[32, 32]];

  return (
    <svg viewBox="0 0 64 64" className="w-full h-full">
      <rect
        x="8"
        y="8"
        width="48"
        height="48"
        rx="2"
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="2"
      />
      <line
        x1="32"
        y1="8"
        x2="32"
        y2="56"
        stroke="#cbd5e1"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <line
        x1="8"
        y1="32"
        x2="56"
        y2="32"
        stroke="#cbd5e1"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      {holes.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="4.8" fill="#1d4ed8" />
      ))}
    </svg>
  );
}

export const PuzzleVisual: React.FC<PuzzleVisualProps> = ({ spec, compact }) => {
  const optionSize = compact ? 'w-12 h-12' : 'w-16 h-16';

  switch (spec.kind) {
    case 'option-shape-dots':
      return (
        <div className={optionSize}>
          <ShapeDotsCell shape={spec.shape} dots={spec.dots} />
        </div>
      );
    case 'option-arrow':
      return (
        <div className={optionSize}>
          <ArrowCell angle={spec.angle} />
        </div>
      );
    case 'option-xor-cell':
      return (
        <div className={optionSize}>
          <XorCell cells={spec.cells} />
        </div>
      );
    case 'option-polygon':
      return (
        <div className={optionSize}>
          <PolygonShape sides={spec.sides} filled={spec.filled} />
        </div>
      );
    case 'option-bars':
      return (
        <div className={optionSize}>
          <BarsCell v={spec.v} h={spec.h} />
        </div>
      );
    case 'option-nested':
      return (
        <div className={optionSize}>
          <NestedCell
            outer={spec.outer}
            outerFilled={spec.outerFilled}
            inner={spec.inner}
            innerFilled={spec.innerFilled}
          />
        </div>
      );
    case 'option-mirror-flag':
      return (
        <div className={optionSize}>
          <MirrorFlagGlyph
            flipX={spec.flipX}
            flipY={spec.flipY}
            dotPos={spec.dotPos}
          />
        </div>
      );
    case 'option-rotate-l':
      return (
        <div className={optionSize}>
          <RotateLGlyph angle={spec.angle} mirrored={spec.mirrored} />
        </div>
      );
    case 'option-paper-holes':
      return (
        <div className={optionSize}>
          <PaperHolesGlyph pattern={spec.pattern} />
        </div>
      );

    case 'matrix-shape-dots':
      return (
        <MatrixGrid
          cells={[
            <ShapeDotsCell key="1" shape="circle" dots={1} />,
            <ShapeDotsCell key="2" shape="triangle" dots={2} />,
            <ShapeDotsCell key="3" shape="square" dots={3} />,
            <ShapeDotsCell key="4" shape="triangle" dots={2} />,
            <ShapeDotsCell key="5" shape="square" dots={3} />,
            <ShapeDotsCell key="6" shape="circle" dots={1} />,
            <ShapeDotsCell key="7" shape="square" dots={3} />,
            <ShapeDotsCell key="8" shape="circle" dots={1} />,
            <QuestionMarkCell key="9" />,
          ]}
        />
      );

    case 'matrix-arrow-rot':
      return (
        <MatrixGrid
          cells={[
            <ArrowCell key="1" angle={0} />,
            <ArrowCell key="2" angle={45} />,
            <ArrowCell key="3" angle={90} />,
            <ArrowCell key="4" angle={90} />,
            <ArrowCell key="5" angle={135} />,
            <ArrowCell key="6" angle={180} />,
            <ArrowCell key="7" angle={180} />,
            <ArrowCell key="8" angle={225} />,
            <QuestionMarkCell key="9" />,
          ]}
        />
      );

    case 'matrix-xor-grid':
      return (
        <MatrixGrid
          cells={[
            <XorCell key="1" cells={[true, true, false, false]} />,
            <XorCell key="2" cells={[false, true, false, true]} />,
            <XorCell key="3" cells={[true, false, false, true]} />,
            <XorCell key="4" cells={[true, false, true, false]} />,
            <XorCell key="5" cells={[false, true, true, false]} />,
            <XorCell key="6" cells={[true, true, false, false]} />,
            <XorCell key="7" cells={[false, true, true, true]} />,
            <XorCell key="8" cells={[true, true, false, false]} />,
            <QuestionMarkCell key="9" />,
          ]}
        />
      );

    case 'seq-polygon-sides':
      return (
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 p-3 bg-white border border-slate-200 rounded-xl">
          {[
            <PolygonShape key="1" sides={3} filled={false} />,
            <PolygonShape key="2" sides={4} filled={true} />,
            <PolygonShape key="3" sides={5} filled={false} />,
            <PolygonShape key="4" sides={6} filled={true} />,
          ].map((node, i) => (
            <React.Fragment key={i}>
              <div className="w-14 h-14 sm:w-16 sm:h-16 p-1.5 bg-slate-50 border border-slate-200 rounded-lg">
                {node}
              </div>
              <span className="text-slate-400 font-mono text-sm">→</span>
            </React.Fragment>
          ))}
          <div className="w-14 h-14 sm:w-16 sm:h-16">
            <QuestionMarkCell />
          </div>
        </div>
      );

    case 'matrix-bars':
      return (
        <MatrixGrid
          cells={[
            <BarsCell key="1" v={1} h={0} />,
            <BarsCell key="2" v={2} h={0} />,
            <BarsCell key="3" v={3} h={0} />,
            <BarsCell key="4" v={1} h={1} />,
            <BarsCell key="5" v={2} h={1} />,
            <BarsCell key="6" v={3} h={1} />,
            <BarsCell key="7" v={1} h={2} />,
            <BarsCell key="8" v={2} h={2} />,
            <QuestionMarkCell key="9" />,
          ]}
        />
      );

    case 'analogy-nested':
      return (
        <div className="flex flex-col gap-3 p-3 bg-white border border-slate-200 rounded-xl max-w-md">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 p-1.5 bg-slate-50 border border-slate-200 rounded-lg">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                <rect
                  x="10"
                  y="10"
                  width="44"
                  height="44"
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="2.4"
                />
                <circle cx="32" cy="32" r="9" fill="#1d4ed8" />
              </svg>
            </div>
            <span className="font-mono text-sm text-slate-500">→</span>
            <div className="w-16 h-16 p-1.5 bg-slate-50 border border-slate-200 rounded-lg">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                <circle cx="32" cy="32" r="22" fill="#1d4ed8" stroke="#0f172a" strokeWidth="2.4" />
                <rect
                  x="23"
                  y="23"
                  width="18"
                  height="18"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 p-1.5 bg-slate-50 border border-slate-200 rounded-lg">
              <NestedCell
                outer="diamond"
                outerFilled={false}
                inner="triangle"
                innerFilled={true}
              />
            </div>
            <span className="font-mono text-sm text-slate-500">→</span>
            <div className="w-16 h-16">
              <QuestionMarkCell />
            </div>
          </div>
        </div>
      );

    case 'number-triads': {
      const triads = [
        { top: '4', left: '3', right: '2', center: '14' },
        { top: '5', left: '4', right: '3', center: '23' },
        { top: '6', left: '5', right: '4', center: '?' },
      ];
      return (
        <div className="flex flex-wrap gap-4 p-3 bg-white border border-slate-200 rounded-xl">
          {triads.map((t, i) => (
            <svg key={i} viewBox="0 0 120 110" className="w-28 h-24">
              <polygon
                points="60,14 14,94 106,94"
                fill="#f8fafc"
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="60" cy="18" r="13" fill="#ffffff" stroke="#334155" strokeWidth="1.8" />
              <circle cx="18" cy="90" r="13" fill="#ffffff" stroke="#334155" strokeWidth="1.8" />
              <circle cx="102" cy="90" r="13" fill="#ffffff" stroke="#334155" strokeWidth="1.8" />
              <circle
                cx="60"
                cy="62"
                r="16"
                fill={t.center === '?' ? '#eff6ff' : '#1d4ed8'}
                stroke="#1d4ed8"
                strokeWidth="1.8"
              />
              <text x="60" y="22" textAnchor="middle" className="font-mono text-[13px] font-semibold fill-slate-900">
                {t.top}
              </text>
              <text x="18" y="94" textAnchor="middle" className="font-mono text-[13px] font-semibold fill-slate-900">
                {t.left}
              </text>
              <text x="102" y="94" textAnchor="middle" className="font-mono text-[13px] font-semibold fill-slate-900">
                {t.right}
              </text>
              <text
                x="60"
                y="67"
                textAnchor="middle"
                className={`font-mono text-[14px] font-bold ${
                  t.center === '?' ? 'fill-blue-700' : 'fill-white'
                }`}
              >
                {t.center}
              </text>
            </svg>
          ))}
        </div>
      );
    }

    case 'cube-net':
      return (
        <div className="inline-block p-3 bg-white border border-slate-200 rounded-xl">
          <svg viewBox="0 0 220 165" className="w-56 h-40">
            {[
              { x: 60, y: 10, label: 'A' },
              { x: 10, y: 60, label: 'B', highlight: true },
              { x: 60, y: 60, label: 'C' },
              { x: 110, y: 60, label: 'D' },
              { x: 160, y: 60, label: 'E' },
              { x: 60, y: 110, label: 'F' },
            ].map((cell) => (
              <g key={cell.label}>
                <rect
                  x={cell.x}
                  y={cell.y}
                  width="50"
                  height="50"
                  fill={cell.highlight ? '#eff6ff' : '#f8fafc'}
                  stroke={cell.highlight ? '#1d4ed8' : '#334155'}
                  strokeWidth={cell.highlight ? '2.4' : '1.8'}
                />
                <text
                  x={cell.x + 25}
                  y={cell.y + 31}
                  textAnchor="middle"
                  className={`font-mono text-lg font-bold ${
                    cell.highlight ? 'fill-blue-700' : 'fill-slate-900'
                  }`}
                >
                  {cell.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'mirror-flag':
      return (
        <div className="inline-flex items-center gap-4 p-3 bg-white border border-slate-200 rounded-xl">
          <div className="w-20 h-20 p-1.5 bg-slate-50 border border-slate-200 rounded-lg">
            <MirrorFlagGlyph flipX={false} flipY={false} dotPos="bottom-right" />
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="font-mono text-xs text-slate-500">M</span>
            <div className="w-0.5 h-20 border-l-2 border-dashed border-blue-600" />
          </div>
          <div className="w-20 h-20">
            <QuestionMarkCell />
          </div>
        </div>
      );

    case 'rotate-l-shape':
      return (
        <div className="inline-flex items-center gap-4 p-3 bg-white border border-slate-200 rounded-xl">
          <div className="w-20 h-20 p-1.5 bg-slate-50 border border-slate-200 rounded-lg">
            <RotateLGlyph angle={0} />
          </div>
          <div className="text-xs font-mono text-slate-600 px-2 py-1 bg-slate-100 rounded">
            90° CCW ↺
          </div>
          <div className="w-20 h-20">
            <QuestionMarkCell />
          </div>
        </div>
      );

    case 'iso-blocks': {
      // Isometric cube helper: grid (gx, gy, gz)
      // gx goes down-right, gy goes down-left, gz goes up
      const ox = 120;
      const oy = 95;
      const s = 22;
      const proj = (gx: number, gy: number, gz: number) => {
        const px = ox + (gx - gy) * s * 0.866;
        const py = oy + (gx + gy) * s * 0.5 - gz * s;
        return [px, py];
      };
      const drawCube = (gx: number, gy: number, gz: number, key: string) => {
        const p001 = proj(gx, gy, gz + 1);
        const p101 = proj(gx + 1, gy, gz + 1);
        const p111 = proj(gx + 1, gy + 1, gz + 1);
        const p011 = proj(gx, gy + 1, gz + 1);
        const p100 = proj(gx + 1, gy, gz);
        const p110 = proj(gx + 1, gy + 1, gz);
        const p010 = proj(gx, gy + 1, gz);

        const pts = (arr: number[][]) =>
          arr.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

        return (
          <g key={key}>
            {/* Top face */}
            <polygon
              points={pts([p001, p101, p111, p011])}
              fill="#eff6ff"
              stroke="#1e293b"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Left face (facing front-left) */}
            <polygon
              points={pts([p011, p111, p110, p010])}
              fill="#bfdbfe"
              stroke="#1e293b"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Right face (facing front-right) */}
            <polygon
              points={pts([p101, p111, p110, p100])}
              fill="#60a5fa"
              stroke="#1e293b"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>
        );
      };

      // Stack heights:
      // (0,0): 3, (1,0): 2, (2,0): 1
      // (0,1): 2, (1,1): 1
      // (0,2): 1
      // Painter's order: increasing (gx + gy), then gz
      const cubes: Array<[number, number, number]> = [];
      const columns: Array<[number, number, number]> = [
        [0, 0, 3],
        [1, 0, 2],
        [0, 1, 2],
        [2, 0, 1],
        [1, 1, 1],
        [0, 2, 1],
      ];
      columns.forEach(([gx, gy, h]) => {
        for (let gz = 0; gz < h; gz++) {
          cubes.push([gx, gy, gz]);
        }
      });
      cubes.sort((a, b) => a[0] + a[1] - (b[0] + b[1]) || a[2] - b[2]);

      return (
        <div className="inline-block p-3 bg-white border border-slate-200 rounded-xl">
          <svg viewBox="0 0 240 185" className="w-60 h-44">
            {cubes.map(([gx, gy, gz]) =>
              drawCube(gx, gy, gz, `${gx}-${gy}-${gz}`)
            )}
          </svg>
        </div>
      );
    }

    case 'paper-fold':
      return (
        <div className="inline-flex flex-wrap items-center gap-3 p-3 bg-white border border-slate-200 rounded-xl">
          {/* Step 1: Fold Left to Right */}
          <svg viewBox="0 0 64 64" className="w-16 h-16">
            <rect x="8" y="8" width="48" height="48" fill="#f8fafc" stroke="#334155" strokeWidth="1.8" />
            <rect x="32" y="8" width="24" height="48" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
            <line x1="32" y1="8" x2="32" y2="56" stroke="#1d4ed8" strokeWidth="1.8" strokeDasharray="3 2" />
            <path d="M16 32 L28 32" stroke="#0f172a" strokeWidth="2" markerEnd="url(#arr)" />
            <polyline points="24,28 29,32 24,36" fill="none" stroke="#0f172a" strokeWidth="2" />
          </svg>
          <span className="font-mono text-xs text-slate-400">→</span>
          {/* Step 2: Fold Top to Bottom */}
          <svg viewBox="0 0 64 64" className="w-16 h-16">
            <rect x="32" y="8" width="24" height="48" fill="#f8fafc" stroke="#334155" strokeWidth="1.8" />
            <rect x="32" y="32" width="24" height="24" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.5" />
            <line x1="32" y1="32" x2="56" y2="32" stroke="#1d4ed8" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="44" y1="14" x2="44" y2="27" stroke="#0f172a" strokeWidth="2" />
            <polyline points="40,23 44,28 48,23" fill="none" stroke="#0f172a" strokeWidth="2" />
          </svg>
          <span className="font-mono text-xs text-slate-400">→</span>
          {/* Step 3: Punch in center of folded quadrant */}
          <svg viewBox="0 0 64 64" className="w-16 h-16">
            <rect x="16" y="16" width="32" height="32" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
            <circle cx="32" cy="32" r="5" fill="#0f172a" />
          </svg>
          <span className="font-mono text-xs text-slate-400">→</span>
          <div className="w-16 h-16">
            <QuestionMarkCell />
          </div>
        </div>
      );

    case 'count-triangles':
      return (
        <div className="inline-block p-3 bg-white border border-slate-200 rounded-xl">
          <svg viewBox="0 0 220 175" className="w-56 h-44">
            <polygon
              points="110,16 22,158 198,158"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Median from top vertex to base */}
            <line x1="110" y1="16" x2="110" y2="158" stroke="#1d4ed8" strokeWidth="2.2" />
            {/* Parallel horizontal line 1 (1/3 down) */}
            <line x1="80.7" y1="63.3" x2="139.3" y2="63.3" stroke="#0f172a" strokeWidth="2.2" />
            {/* Parallel horizontal line 2 (2/3 down) */}
            <line x1="51.3" y1="110.7" x2="168.7" y2="110.7" stroke="#0f172a" strokeWidth="2.2" />
          </svg>
        </div>
      );

    default:
      return null;
  }
};
