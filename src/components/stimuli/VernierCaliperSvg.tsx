import React from 'react';

interface VernierCaliperSvgProps {
  mainCm: number;
  vernierIndex: number;
  objectLabel?: string;
}

export const VernierCaliperSvg: React.FC<VernierCaliperSvgProps> = ({
  mainCm,
  vernierIndex,
  objectLabel = 'Benda Uji',
}) => {
  // Total reading in cm: mainCm + vernierIndex * 0.01
  const readingCm = +(mainCm + vernierIndex * 0.01).toFixed(2);
  // Scale geometry: 1 cm = 100 SVG units, so 0.1 cm (1 mm) = 10 SVG units, 0.01 cm = 1 SVG unit
  const pxPerCm = 100;
  // Jaw origin: when reading == 0, vernier zero aligns with main scale 0 at x = 140
  const originX = 140;
  const vernierZeroX = originX + readingCm * pxPerCm;

  // Main scale ticks: 0.0 cm to 5.5 cm
  const mainTicks: { x: number; cm: number; isMajor: boolean; isHalf: boolean }[] = [];
  for (let mm = 0; mm <= 55; mm++) {
    const cm = mm / 10;
    mainTicks.push({
      x: originX + cm * pxPerCm,
      cm,
      isMajor: mm % 10 === 0,
      isHalf: mm % 5 === 0 && mm % 10 !== 0,
    });
  }

  // Vernier scale ticks: 10 divisions spanning 0.9 cm (9 mm), so each tick = 0.09 cm = 9 SVG units
  const vernierTicks: { x: number; idx: number; isMajor: boolean }[] = [];
  for (let i = 0; i <= 10; i++) {
    vernierTicks.push({
      x: vernierZeroX + i * 9,
      idx: i,
      isMajor: i === 0 || i === 5 || i === 10,
    });
  }

  // Zoomed optical loupe centered around the scale region
  const loupeScale = 1.65;
  const loupeCenterSourceX = vernierZeroX + 45;
  const loupeCenterViewX = 455;
  const loupeCenterViewY = 272;

  return (
    <svg
      viewBox="0 0 740 370"
      className="w-full h-auto select-none"
      role="img"
      aria-label={`Gambar jangka sorong mengukur ${objectLabel}`}
    >
      <defs>
        <linearGradient id="steelBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="steelSlider" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="specimenGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#115e59" />
        </linearGradient>
        <clipPath id="loupeClip">
          <rect x="235" y="204" width="460" height="146" rx="12" />
        </clipPath>
      </defs>

      {/* Background frame */}
      <rect x="0" y="0" width="740" height="370" rx="12" fill="#ffffff" />

      {/* Fixed Upper & Lower Left Jaw */}
      <path
        d={`M 95 28 L 122 28 L 140 62 L 140 165 L 116 165 L 95 130 Z`}
        fill="url(#steelBody)"
        stroke="#475569"
        strokeWidth="1.6"
      />
      {/* Main Beam */}
      <rect
        x="140"
        y="62"
        width="570"
        height="48"
        fill="url(#steelBody)"
        stroke="#475569"
        strokeWidth="1.6"
      />
      {/* Depth rod hint on far right */}
      <rect
        x="710"
        y="82"
        width="22"
        height="8"
        fill="#94a3b8"
        stroke="#475569"
        strokeWidth="1.2"
      />

      {/* Clamped Specimen between lower jaws (x = 140 to vernierZeroX) */}
      <rect
        x={originX}
        y="124"
        width={readingCm * pxPerCm}
        height="34"
        rx="2"
        fill="url(#specimenGrad)"
        fillOpacity="0.18"
        stroke="#0f766e"
        strokeWidth="1.6"
      />
      <text
        x={originX + (readingCm * pxPerCm) / 2}
        y="145"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#0f766e"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {objectLabel}
      </text>

      {/* Main Scale Ticks along bottom edge of main beam (y = 110) */}
      {mainTicks.map((t, i) => {
        const tickLen = t.isMajor ? 18 : t.isHalf ? 13 : 9;
        return (
          <g key={i}>
            <line
              x1={t.x}
              y1={110}
              x2={t.x}
              y2={110 - tickLen}
              stroke="#0f172a"
              strokeWidth={t.isMajor ? 1.5 : 1}
            />
            {t.isMajor && (
              <text
                x={t.x}
                y={84}
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#0f172a"
                fontFamily="JetBrains Mono, monospace"
              >
                {t.cm.toFixed(0)}
              </text>
            )}
          </g>
        );
      })}
      <text
        x="154"
        y="78"
        fontSize="10"
        fontWeight="600"
        fill="#475569"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        cm
      </text>

      {/* Sliding Jaw + Vernier Carriage */}
      <path
        d={`M ${vernierZeroX} 165 L ${vernierZeroX + 22} 165 L ${vernierZeroX + 42} 135 L ${vernierZeroX + 122} 135 L ${vernierZeroX + 122} 110 L ${vernierZeroX - 6} 110 L ${vernierZeroX - 6} 125 L ${vernierZeroX} 125 Z`}
        fill="url(#steelSlider)"
        stroke="#334155"
        strokeWidth="1.6"
      />
      {/* Upper sliding jaw */}
      <path
        d={`M ${vernierZeroX} 62 L ${vernierZeroX} 28 L ${vernierZeroX + 24} 28 L ${vernierZeroX + 24} 62 Z`}
        fill="url(#steelSlider)"
        stroke="#334155"
        strokeWidth="1.6"
      />
      {/* Lock screw */}
      <rect
        x={vernierZeroX + 54}
        y="48"
        width="16"
        height="14"
        rx="2"
        fill="#94a3b8"
        stroke="#334155"
        strokeWidth="1.3"
      />

      {/* Vernier Scale Ticks along top edge of slider (y = 110 downwards) */}
      {vernierTicks.map((vt) => (
        <g key={vt.idx}>
          <line
            x1={vt.x}
            y1={110}
            x2={vt.x}
            y2={110 + (vt.isMajor ? 12 : 8)}
            stroke="#0f766e"
            strokeWidth={vt.isMajor ? 1.5 : 1}
          />
          {vt.isMajor && (
            <text
              x={vt.x}
              y={132}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#0f766e"
              fontFamily="JetBrains Mono, monospace"
            >
              {vt.idx}
            </text>
          )}
        </g>
      ))}

      {/* Precision Optical Zoom Window (No answer labels, pure magnified geometry) */}
      <text
        x="235"
        y="194"
        fontSize="11.5"
        fontWeight="600"
        fill="#334155"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Tampilan Perbesaran Skala Utama &amp; Nonius (Ketelitian 0,01 cm)
      </text>

      <rect
        x="235"
        y="204"
        width="460"
        height="146"
        rx="12"
        fill="#f8fafc"
        stroke="#0d9488"
        strokeWidth="1.8"
      />

      <g clipPath="url(#loupeClip)">
        <g
          transform={`translate(${loupeCenterViewX}, ${loupeCenterViewY}) scale(${loupeScale}) translate(${-loupeCenterSourceX}, -110)`}
        >
          {/* Main beam section inside loupe */}
          <rect
            x="130"
            y="62"
            width="600"
            height="48"
            fill="#ffffff"
            stroke="#64748b"
            strokeWidth="1"
          />
          {/* Main scale ticks inside loupe */}
          {mainTicks.map((t, i) => {
            const tickLen = t.isMajor ? 20 : t.isHalf ? 15 : 10;
            return (
              <g key={`z-m-${i}`}>
                <line
                  x1={t.x}
                  y1={110}
                  x2={t.x}
                  y2={110 - tickLen}
                  stroke="#0f172a"
                  strokeWidth={t.isMajor ? 1.4 : 0.9}
                />
                {t.isMajor && (
                  <text
                    x={t.x}
                    y={82}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="700"
                    fill="#0f172a"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {t.cm.toFixed(0)}
                  </text>
                )}
              </g>
            );
          })}

          {/* Slider plate inside loupe */}
          <rect
            x={vernierZeroX - 8}
            y="110"
            width="135"
            height="42"
            fill="#f0fdfa"
            stroke="#0f766e"
            strokeWidth="1"
          />
          {vernierTicks.map((vt) => (
            <g key={`z-v-${vt.idx}`}>
              <line
                x1={vt.x}
                y1={110}
                x2={vt.x}
                y2={110 + (vt.isMajor ? 15 : 11)}
                stroke="#0f766e"
                strokeWidth={vt.isMajor ? 1.4 : 0.95}
              />
              <text
                x={vt.x}
                y={137}
                textAnchor="middle"
                fontSize={vt.idx === 10 ? '8.5' : '9.5'}
                fontWeight="700"
                fill="#0f766e"
                fontFamily="JetBrains Mono, monospace"
              >
                {vt.idx}
              </text>
            </g>
          ))}
        </g>
      </g>

      {/* Connector lines from actual scale to zoom box */}
      <line
        x1={vernierZeroX}
        y1="142"
        x2="235"
        y2="204"
        stroke="#0d9488"
        strokeDasharray="4 3"
        strokeWidth="1.2"
      />
      <line
        x1={vernierZeroX + 90}
        y1="142"
        x2="695"
        y2="204"
        stroke="#0d9488"
        strokeDasharray="4 3"
        strokeWidth="1.2"
      />

      {/* Legend note */}
      <text
        x="24"
        y="246"
        fontSize="11.5"
        fontWeight="700"
        fill="#334155"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Keterangan Skala:
      </text>
      <text
        x="24"
        y="266"
        fontSize="11"
        fill="#475569"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        • Skala utama: 1 strip = 0,1 cm
      </text>
      <text
        x="24"
        y="284"
        fontSize="11"
        fill="#475569"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        • Skala nonius: 10 bagian = 0,9 cm
      </text>
      <text
        x="24"
        y="302"
        fontSize="11"
        fill="#0f766e"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        • Ketelitian (nst) = 0,01 cm
      </text>
    </svg>
  );
};
