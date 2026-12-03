import React from 'react';

interface MicrometerItem {
  label: string;
  valueMm: number;
  precisionMm: number;
}

interface MicrometerSvgProps {
  readings: MicrometerItem[];
}

const SingleMicrometerPanel: React.FC<{
  item: MicrometerItem;
  index: number;
}> = ({ item }) => {
  const { label, valueMm } = item;

  // Main scale window logic: show from startMm up to sleeveEdgeMm
  // If valueMm <= 8, start at 0 mm; if valueMm > 8 (e.g. 14.55 mm), start at 10 mm or show compressed 0..16
  // Showing 0..16 when valueMm > 10 with clean spacing keeps zero ambiguity!
  const startMm = valueMm > 10 ? 10 : 0;
  const maxVisibleMm = Math.floor(valueMm);
  const pxPerMm = 26;
  const sleeveStartX = 210;
  const thimbleEdgeX = sleeveStartX + (valueMm - startMm) * pxPerMm;
  const datumY = 105;

  // Upper integer ticks (1 mm)
  const upperTicks: { mm: number; x: number; labeled: boolean }[] = [];
  for (let m = startMm; m <= maxVisibleMm; m++) {
    upperTicks.push({
      mm: m,
      x: sleeveStartX + (m - startMm) * pxPerMm,
      labeled: m % 5 === 0 || m === startMm,
    });
  }

  // Lower half-mm ticks (0.5 mm) strictly if <= valueMm
  const halfTicks: { mm: number; x: number }[] = [];
  for (let m = startMm; m <= maxVisibleMm; m++) {
    const halfVal = m + 0.5;
    if (halfVal <= valueMm + 0.0001) {
      halfTicks.push({
        mm: halfVal,
        x: sleeveStartX + (halfVal - startMm) * pxPerMm,
      });
    }
  }

  // Thimble reading (0..49)
  const fractional = +(valueMm - Math.floor(valueMm * 2) / 2).toFixed(2);
  const thimbleVal = Math.round(fractional * 100) % 50;

  // Render 15 ticks centered around thimbleVal (-7 to +7)
  // On standard micrometer, values increase going upward
  const thimbleOffsets: number[] = [];
  for (let off = -7; off <= 7; off++) {
    thimbleOffsets.push(off);
  }
  const pxPerThimbleTick = 8.2;

  return (
    <svg
      viewBox="0 0 640 210"
      className="w-full h-auto select-none"
      role="img"
      aria-label={`Skala mikrometer sekrup untuk ${label}`}
    >
      <defs>
        <linearGradient id="frameU" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="metalCyl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="35%" stopColor="#f8fafc" />
          <stop offset="70%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="640" height="210" rx="10" fill="#ffffff" />

      {/* Title label inside panel */}
      <text
        x="18"
        y="26"
        fontSize="13"
        fontWeight="700"
        fill="#0f766e"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {label} (Ketelitian 0,01 mm)
      </text>

      {/* Left C-Frame / Anvil + Spindle gripping specimen */}
      <path
        d="M 44 82 L 44 125 C 44 162 82 184 124 184 C 154 184 176 168 184 140 L 200 140 C 192 178 162 200 124 200 C 68 200 26 170 26 125 L 26 82 Z"
        fill="url(#frameU)"
      />
      {/* Anvil */}
      <rect
        x="44"
        y="93"
        width="32"
        height="24"
        fill="url(#metalCyl)"
        stroke="#475569"
        strokeWidth="1.2"
      />
      {/* Measured Specimen */}
      <rect
        x="76"
        y="83"
        width="40"
        height="44"
        rx="4"
        fill="#ccfbf1"
        stroke="#0d9488"
        strokeWidth="1.6"
      />
      {/* Spindle */}
      <rect
        x="116"
        y="95"
        width="68"
        height="20"
        fill="url(#metalCyl)"
        stroke="#475569"
        strokeWidth="1.2"
      />
      {/* Collar */}
      <rect
        x="174"
        y="74"
        width="26"
        height="62"
        rx="2"
        fill="#475569"
        stroke="#1e293b"
        strokeWidth="1.3"
      />

      {/* Sleeve (Main Scale Cylinder) */}
      <rect
        x="200"
        y="72"
        width={Math.max(150, thimbleEdgeX - 200 + 8)}
        height="66"
        fill="url(#metalCyl)"
        stroke="#475569"
        strokeWidth="1.4"
      />

      {/* Break indicator if startMm > 0 */}
      {startMm > 0 && (
        <text
          x="204"
          y="132"
          fontSize="9"
          fontWeight="600"
          fill="#475569"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          mulai {startMm} mm
        </text>
      )}

      {/* Horizontal Datum Line */}
      <line
        x1="200"
        y1={datumY}
        x2={thimbleEdgeX}
        y2={datumY}
        stroke="#0f172a"
        strokeWidth="1.5"
      />

      {/* Upper 1 mm Ticks */}
      {upperTicks.map((t) => (
        <g key={`u-${t.mm}`}>
          <line
            x1={t.x}
            y1={datumY}
            x2={t.x}
            y2={datumY - (t.labeled ? 18 : 12)}
            stroke="#0f172a"
            strokeWidth={t.labeled ? 1.5 : 1.1}
          />
          {t.labeled && (
            <text
              x={t.x}
              y={datumY - 22}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="#0f172a"
              fontFamily="JetBrains Mono, monospace"
            >
              {t.mm}
            </text>
          )}
        </g>
      ))}

      {/* Lower 0.5 mm Ticks */}
      {halfTicks.map((t) => (
        <line
          key={`h-${t.mm}`}
          x1={t.x}
          y1={datumY}
          x2={t.x}
          y2={datumY + 13}
          stroke="#0f172a"
          strokeWidth="1.2"
        />
      ))}

      {/* Thimble Bevel & Rotating Drum */}
      <polygon
        points={`${thimbleEdgeX},70 ${thimbleEdgeX + 26},52 ${thimbleEdgeX + 26},158 ${thimbleEdgeX},140`}
        fill="#f8fafc"
        stroke="#334155"
        strokeWidth="1.5"
      />
      <rect
        x={thimbleEdgeX + 26}
        y="52"
        width="102"
        height="106"
        fill="url(#metalCyl)"
        stroke="#334155"
        strokeWidth="1.5"
      />
      {/* Knurled grip + Ratchet */}
      <rect
        x={thimbleEdgeX + 128}
        y="62"
        width="26"
        height="86"
        rx="3"
        fill="#64748b"
        stroke="#334155"
        strokeWidth="1.4"
      />
      <rect
        x={thimbleEdgeX + 154}
        y="78"
        width="18"
        height="54"
        rx="2"
        fill="#475569"
        stroke="#1e293b"
        strokeWidth="1.2"
      />

      {/* Thimble Scale Ticks */}
      {thimbleOffsets.map((off) => {
        const val = (thimbleVal + off + 50) % 50;
        const y = datumY - off * pxPerThimbleTick;
        if (y < 58 || y > 152) return null;
        const isFive = val % 5 === 0;
        const isAligned = off === 0;
        return (
          <g key={`th-${off}`}>
            <line
              x1={thimbleEdgeX + 26}
              y1={y}
              x2={thimbleEdgeX + 26 - (isFive ? 17 : 11)}
              y2={y}
              stroke={isAligned ? '#0f766e' : '#0f172a'}
              strokeWidth={isAligned ? 1.8 : isFive ? 1.4 : 1}
            />
            {isFive && (
              <text
                x={thimbleEdgeX + 34}
                y={y + 4}
                fontSize="11"
                fontWeight="700"
                fill="#0f172a"
                fontFamily="JetBrains Mono, monospace"
              >
                {val}
              </text>
            )}
          </g>
        );
      })}

      {/* Unit tag */}
      <text
        x={thimbleEdgeX + 68}
        y="148"
        fontSize="10"
        fontWeight="600"
        fill="#475569"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        × 0,01 mm
      </text>
    </svg>
  );
};

export const MicrometerSvg: React.FC<MicrometerSvgProps> = ({ readings }) => {
  return (
    <div className="space-y-4">
      {readings.map((item, idx) => (
        <div
          key={item.label}
          className="rounded-lg border border-slate-200 bg-white overflow-hidden"
        >
          <SingleMicrometerPanel item={item} index={idx} />
        </div>
      ))}
    </div>
  );
};
