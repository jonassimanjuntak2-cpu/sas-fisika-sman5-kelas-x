import React from 'react';

interface RulerBlockSvgProps {
  startCm: number;
  endCm: number;
  objectLabel: string;
}

export const RulerBlockSvg: React.FC<RulerBlockSvgProps> = ({
  startCm,
  endCm,
  objectLabel,
}) => {
  const originX = 48;
  const pxPerCm = 60;
  const blockLeftX = originX + startCm * pxPerCm;
  const blockRightX = originX + endCm * pxPerCm;

  const ticks: { mm: number; x: number; isCm: boolean; isHalf: boolean }[] = [];
  for (let mm = 0; mm <= 105; mm++) {
    ticks.push({
      mm,
      x: originX + (mm / 10) * pxPerCm,
      isCm: mm % 10 === 0,
      isHalf: mm % 5 === 0 && mm % 10 !== 0,
    });
  }

  return (
    <svg
      viewBox="0 0 720 210"
      className="w-full h-auto select-none"
      role="img"
      aria-label={`Pengukuran panjang ${objectLabel} menggunakan mistar`}
    >
      <defs>
        <linearGradient id="woodBlock" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#99f6e4" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="720" height="210" rx="12" fill="#ffffff" />

      {/* Measured Rectangular Block */}
      <rect
        x={blockLeftX}
        y="36"
        width={blockRightX - blockLeftX}
        height="54"
        rx="4"
        fill="url(#woodBlock)"
        fillOpacity="0.25"
        stroke="#0f766e"
        strokeWidth="2"
      />
      <text
        x={(blockLeftX + blockRightX) / 2}
        y="68"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill="#115e59"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {objectLabel}
      </text>

      {/* Guide alignment dashed lines */}
      <line
        x1={blockLeftX}
        y1="90"
        x2={blockLeftX}
        y2="112"
        stroke="#0d9488"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <line
        x1={blockRightX}
        y1="90"
        x2={blockRightX}
        y2="112"
        stroke="#0d9488"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {/* Precision Steel Ruler */}
      <rect
        x="28"
        y="112"
        width="664"
        height="66"
        rx="5"
        fill="#f8fafc"
        stroke="#475569"
        strokeWidth="1.8"
      />

      {ticks.map((t) => {
        const len = t.isCm ? 24 : t.isHalf ? 17 : 11;
        return (
          <g key={t.mm}>
            <line
              x1={t.x}
              y1="112"
              x2={t.x}
              y2={112 + len}
              stroke="#0f172a"
              strokeWidth={t.isCm ? 1.6 : 1}
            />
            {t.isCm && (
              <text
                x={t.x}
                y="156"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#0f172a"
                fontFamily="JetBrains Mono, monospace"
              >
                {t.mm / 10}
              </text>
            )}
          </g>
        );
      })}

      <text
        x="672"
        y="156"
        textAnchor="end"
        fontSize="12"
        fontWeight="700"
        fill="#475569"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        cm
      </text>
    </svg>
  );
};
