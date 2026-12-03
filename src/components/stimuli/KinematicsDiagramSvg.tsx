import React from 'react';
import { KinematicsDiagramStimulus } from '../../types/quiz';

interface KinematicsDiagramSvgProps {
  stimulus: KinematicsDiagramStimulus;
}

export const KinematicsDiagramSvg: React.FC<KinematicsDiagramSvgProps> = ({
  stimulus,
}) => {
  const { diagramType, params } = stimulus;

  if (diagramType === 'path-linear') {
    return (
      <svg
        viewBox="0 0 680 190"
        className="w-full h-auto select-none"
        role="img"
        aria-label={stimulus.title}
      >
        <defs>
          <marker
            id="arrowTosca"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 9 3.5, 0 7" fill="#0d9488" />
          </marker>
          <marker
            id="arrowSlate"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 9 3.5, 0 7" fill="#334155" />
          </marker>
        </defs>
        <rect x="0" y="0" width="680" height="190" rx="12" fill="#ffffff" />

        {/* Reference road line */}
        <line x1="60" y1="125" x2="620" y2="125" stroke="#cbd5e1" strokeWidth="2" />

        {/* Points A (0m), C (75m), B (120m) scaled: 1m = 4px starting at x=90 */}
        <circle cx="90" cy="125" r="6" fill="#0f766e" />
        <text x="90" y="150" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
          A (Awal)
        </text>

        <circle cx="390" cy="125" r="6" fill="#0f766e" />
        <text x="390" y="150" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
          C (Akhir)
        </text>

        <circle cx="570" cy="125" r="6" fill="#475569" />
        <text x="570" y="150" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
          B (Titik Balik)
        </text>

        {/* Vector A -> B (120 m Timur) */}
        <line
          x1="90"
          y1="65"
          x2="564"
          y2="65"
          stroke="#0d9488"
          strokeWidth="3"
          markerEnd="url(#arrowTosca)"
        />
        <text x="330" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f766e">
          Tahap 1: {params.d1} m ke Timur →
        </text>

        {/* Vector B -> C (45 m Barat) */}
        <line
          x1="570"
          y1="95"
          x2="396"
          y2="95"
          stroke="#334155"
          strokeWidth="3"
          markerEnd="url(#arrowSlate)"
        />
        <text x="480" y="86" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#334155">
          ← Tahap 2: {params.d2} m ke Barat
        </text>

        {/* Compass direction hint */}
        <text x="595" y="34" fontSize="11.5" fontWeight="600" fill="#64748b">
          Barat ← | → Timur
        </text>
      </svg>
    );
  }

  if (diagramType === 'circular-3x') {
    return (
      <svg
        viewBox="0 0 640 240"
        className="w-full h-auto select-none"
        role="img"
        aria-label={stimulus.title}
      >
        <defs>
          <marker id="arrowCirc" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
            <polygon points="0 0, 8 3.5, 0 7" fill="#0d9488" />
          </marker>
        </defs>
        <rect x="0" y="0" width="640" height="240" rx="12" fill="#ffffff" />

        {/* Circular track */}
        <circle
          cx="230"
          cy="120"
          r="82"
          fill="#f0fdfa"
          stroke="#0d9488"
          strokeWidth="3"
          strokeDasharray="8 5"
        />
        {/* Radius line */}
        <line x1="230" y1="120" x2="312" y2="120" stroke="#334155" strokeWidth="2" />
        <circle cx="230" cy="120" r="4" fill="#0f172a" />
        <text x="218" y="124" fontSize="12" fontWeight="700" fill="#0f172a">
          O
        </text>
        <text x="272" y="112" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
          R = {params.radius} m
        </text>

        {/* Point P (Start & Finish) */}
        <circle cx="312" cy="120" r="6" fill="#0f766e" />
        <text x="324" y="124" fontSize="13" fontWeight="700" fill="#0f766e">
          P (Awal &amp; Akhir)
        </text>

        {/* Directional arc arrow */}
        <path
          d="M 295 68 A 82 82 0 0 0 210 40"
          fill="none"
          stroke="#0d9488"
          strokeWidth="3"
          markerEnd="url(#arrowCirc)"
        />

        {/* Info box on right */}
        <rect x="400" y="64" width="210" height="112" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="418" y="92" fontSize="12.5" fontWeight="700" fill="#0f172a">
          Data Lintasan Melingkar:
        </text>
        <text x="418" y="116" fontSize="12" fill="#334155">
          • Jari-jari (R) = {params.radius} m
        </text>
        <text x="418" y="138" fontSize="12" fill="#334155">
          • Jumlah putaran = {params.laps} kali penuh
        </text>
        <text x="418" y="160" fontSize="12" fill="#334155">
          • Kembali tepat di titik P
        </text>
      </svg>
    );
  }

  if (diagramType === 'compass-4-vectors') {
    // Origin O at (250, 140), scale: 1m = 1.3px
    // N 60 -> (250, 62)
    // E 80 -> (354, 62)
    // S 120 -> (354, 218)
    // W 160 -> (146, 218)
    return (
      <svg
        viewBox="0 0 640 270"
        className="w-full h-auto select-none"
        role="img"
        aria-label={stimulus.title}
      >
        <defs>
          <marker id="vecArrow" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
            <polygon points="0 0, 8 3.5, 0 7" fill="#0d9488" />
          </marker>
          <marker id="axisArrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
            <polygon points="0 0, 7 3, 0 6" fill="#64748b" />
          </marker>
        </defs>
        <rect x="0" y="0" width="640" height="270" rx="12" fill="#ffffff" />

        {/* Subtle grid */}
        <line x1="80" y1="140" x2="430" y2="140" stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1="250" y1="25" x2="250" y2="245" stroke="#e2e8f0" strokeWidth="1.2" strokeDasharray="4 4" />

        {/* Compass Rose Top Right */}
        <g transform="translate(545, 70)">
          <circle cx="0" cy="0" r="36" fill="#f8fafc" stroke="#cbd5e1" />
          <line x1="0" y1="24" x2="0" y2="-24" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#axisArrow)" />
          <line x1="-24" y1="0" x2="24" y2="0" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#axisArrow)" />
          <text x="0" y="-27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">U</text>
          <text x="0" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">S</text>
          <text x="29" y="4" fontSize="11" fontWeight="700" fill="#475569">T</text>
          <text x="-31" y="4" fontSize="11" fontWeight="700" fill="#475569">B</text>
        </g>

        {/* Origin O */}
        <circle cx="250" cy="140" r="5" fill="#0f172a" />
        <text x="236" y="136" fontSize="12" fontWeight="700" fill="#0f172a">O</text>

        {/* 1. North 60m */}
        <line x1="250" y1="140" x2="250" y2="66" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#vecArrow)" />
        <text x="242" y="102" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#0f766e">60 m (U)</text>

        {/* 2. East 80m */}
        <line x1="250" y1="62" x2="348" y2="62" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#vecArrow)" />
        <text x="302" y="52" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">80 m (T)</text>

        {/* 3. South 120m */}
        <line x1="354" y1="62" x2="354" y2="212" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#vecArrow)" />
        <text x="364" y="140" fontSize="11.5" fontWeight="700" fill="#0f766e">120 m (S)</text>

        {/* 4. West 160m */}
        <line x1="354" y1="218" x2="152" y2="218" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#vecArrow)" />
        <text x="255" y="236" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">160 m (B)</text>

        {/* End point */}
        <circle cx="146" cy="218" r="5.5" fill="#334155" />
        <text x="136" y="222" textAnchor="end" fontSize="12" fontWeight="700" fill="#334155">Akhir</text>
      </svg>
    );
  }

  if (diagramType === 'square-track') {
    return (
      <svg
        viewBox="0 0 640 230"
        className="w-full h-auto select-none"
        role="img"
        aria-label={stimulus.title}
      >
        <defs>
          <marker id="sqArrow" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
            <polygon points="0 0, 8 3.5, 0 7" fill="#0d9488" />
          </marker>
        </defs>
        <rect x="0" y="0" width="640" height="230" rx="12" fill="#ffffff" />

        <rect x="135" y="45" width="140" height="140" fill="#f0fdfa" stroke="#0d9488" strokeWidth="2.5" />
        {/* Arrows on edges */}
        <line x1="175" y1="45" x2="225" y2="45" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#sqArrow)" />
        <line x1="275" y1="85" x2="275" y2="135" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#sqArrow)" />

        <circle cx="135" cy="45" r="5" fill="#0f766e" />
        <text x="122" y="42" fontSize="13" fontWeight="700" fill="#0f172a">A</text>
        <text x="284" y="42" fontSize="13" fontWeight="700" fill="#0f172a">B</text>
        <text x="284" y="195" fontSize="13" fontWeight="700" fill="#0f172a">C</text>
        <text x="122" y="195" fontSize="13" fontWeight="700" fill="#0f172a">D</text>

        <text x="205" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f766e">
          {params.side} m
        </text>
        <text x="298" y="118" fontSize="12" fontWeight="700" fill="#0f766e">
          {params.side} m
        </text>

        <rect x="355" y="60" width="240" height="110" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="375" y="88" fontSize="12.5" fontWeight="700" fill="#0f172a">
          Lintasan Persegi ABCD
        </text>
        <text x="375" y="112" fontSize="12" fill="#334155">
          • Panjang sisi = {params.side} m
        </text>
        <text x="375" y="134" fontSize="12" fill="#334155">
          • 1 putaran penuh (kembali ke A)
        </text>
        <text x="375" y="156" fontSize="12" fill="#334155">
          • Waktu tempuh = {params.time} sekon
        </text>
      </svg>
    );
  }

  if (diagramType === 'two-cars-meeting') {
    return (
      <svg
        viewBox="0 0 680 190"
        className="w-full h-auto select-none"
        role="img"
        aria-label={stimulus.title}
      >
        <defs>
          <marker id="carA" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
            <polygon points="0 0, 8 3.5, 0 7" fill="#0d9488" />
          </marker>
          <marker id="carB" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
            <polygon points="0 0, 8 3.5, 0 7" fill="#334155" />
          </marker>
        </defs>
        <rect x="0" y="0" width="680" height="190" rx="12" fill="#ffffff" />

        {/* Road */}
        <rect x="40" y="110" width="600" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1" />
        <line x1="45" y1="122" x2="635" y2="122" stroke="#94a3b8" strokeDasharray="10 8" strokeWidth="1.5" />

        {/* Car A on Left */}
        <rect x="70" y="84" width="66" height="28" rx="6" fill="#0d9488" />
        <circle cx="86" cy="112" r="6" fill="#0f172a" />
        <circle cx="120" cy="112" r="6" fill="#0f172a" />
        <text x="103" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
          Mobil A
        </text>
        <line x1="144" y1="98" x2="220" y2="98" stroke="#0d9488" strokeWidth="3" markerEnd="url(#carA)" />
        <text x="144" y="74" fontSize="12" fontWeight="700" fill="#0f766e">
          vA = {params.vA_kmh} km/jam
        </text>

        {/* Car B on Right */}
        <rect x="544" y="84" width="66" height="28" rx="6" fill="#334155" />
        <circle cx="560" cy="112" r="6" fill="#0f172a" />
        <circle cx="594" cy="112" r="6" fill="#0f172a" />
        <text x="577" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">
          Mobil B
        </text>
        <line x1="536" y1="98" x2="460" y2="98" stroke="#334155" strokeWidth="3" markerEnd="url(#carB)" />
        <text x="455" y="74" fontSize="12" fontWeight="700" fill="#334155">
          vB = {params.vB_kmh} km/jam
        </text>

        {/* Distance dimension */}
        <line x1="103" y1="154" x2="577" y2="154" stroke="#475569" strokeWidth="1.5" />
        <line x1="103" y1="146" x2="103" y2="162" stroke="#475569" strokeWidth="1.5" />
        <line x1="577" y1="146" x2="577" y2="162" stroke="#475569" strokeWidth="1.5" />
        <rect x="292" y="143" width="96" height="22" rx="4" fill="#ffffff" />
        <text x="340" y="158" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
          d = {params.distance} m
        </text>
      </svg>
    );
  }

  if (diagramType === 'runway-takeoff') {
    return (
      <svg
        viewBox="0 0 680 185"
        className="w-full h-auto select-none"
        role="img"
        aria-label={stimulus.title}
      >
        <defs>
          <marker id="planeArr" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
            <polygon points="0 0, 8 3.5, 0 7" fill="#0d9488" />
          </marker>
        </defs>
        <rect x="0" y="0" width="680" height="185" rx="12" fill="#ffffff" />

        {/* Runway */}
        <rect x="45" y="115" width="590" height="22" rx="3" fill="#e2e8f0" stroke="#94a3b8" />
        <line x1="55" y1="126" x2="625" y2="126" stroke="#ffffff" strokeDasharray="14 10" strokeWidth="2" />

        {/* Plane silhouette at start */}
        <path d="M 70 106 L 122 106 L 132 98 L 106 98 L 96 84 L 88 84 L 94 98 L 76 98 L 70 90 Z" fill="#0f766e" />
        <text x="95" y="75" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">
          v₀ = 0 m/s
        </text>

        {/* Acceleration vector */}
        <line x1="150" y1="98" x2="310" y2="98" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#planeArr)" />
        <text x="230" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f766e">
          a = {params.accel} m/s²
        </text>

        {/* Takeoff marker */}
        <line x1="575" y1="68" x2="575" y2="115" stroke="#334155" strokeDasharray="4 3" strokeWidth="1.5" />
        <text x="575" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
          Lepas Landas (vₜ = ?)
        </text>

        {/* Distance brace */}
        <line x1="95" y1="154" x2="575" y2="154" stroke="#475569" strokeWidth="1.5" />
        <line x1="95" y1="147" x2="95" y2="161" stroke="#475569" strokeWidth="1.5" />
        <line x1="575" y1="147" x2="575" y2="161" stroke="#475569" strokeWidth="1.5" />
        <rect x="285" y="143" width="100" height="22" fill="#ffffff" />
        <text x="335" y="158" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f172a">
          s = {params.distance} m
        </text>
      </svg>
    );
  }

  if (diagramType === 'vertical-up') {
    return (
      <svg
        viewBox="0 0 600 220"
        className="w-full h-auto select-none"
        role="img"
        aria-label={stimulus.title}
      >
        <defs>
          <marker id="upArr" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
            <polygon points="0 0, 8 3.5, 0 7" fill="#0d9488" />
          </marker>
        </defs>
        <rect x="0" y="0" width="600" height="220" rx="12" fill="#ffffff" />

        {/* Ground */}
        <line x1="60" y1="186" x2="330" y2="186" stroke="#334155" strokeWidth="2.5" />
        {/* Peak dashed level */}
        <line x1="120" y1="42" x2="280" y2="42" stroke="#94a3b8" strokeDasharray="5 4" strokeWidth="1.5" />
        <circle cx="195" cy="42" r="10" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" strokeDasharray="3 2" />
        <text x="218" y="46" fontSize="12" fontWeight="700" fill="#334155">
          Titik Tertinggi (vₜ = 0)
        </text>

        {/* Trajectory & Initial ball */}
        <line x1="195" y1="176" x2="195" y2="58" stroke="#0d9488" strokeWidth="2.5" strokeDasharray="5 4" markerEnd="url(#upArr)" />
        <circle cx="195" cy="176" r="10" fill="#0d9488" />
        <text x="218" y="176" fontSize="12" fontWeight="700" fill="#0f766e">
          v₀ = {params.v0} m/s ↑
        </text>

        {/* Data box */}
        <rect x="370" y="58" width="195" height="106" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="386" y="84" fontSize="12" fontWeight="700" fill="#0f172a">Gerak Vertikal ke Atas</text>
        <text x="386" y="108" fontSize="12" fill="#334155">• v₀ = {params.v0} m/s</text>
        <text x="386" y="130" fontSize="12" fill="#334155">• g = {params.g} m/s² (ke bawah)</text>
        <text x="386" y="152" fontSize="12" fill="#334155">• Di puncak: vₜ = 0 m/s</text>
      </svg>
    );
  }

  // vertical-down
  return (
    <svg
      viewBox="0 0 600 225"
      className="w-full h-auto select-none"
      role="img"
      aria-label={stimulus.title}
    >
      <defs>
        <marker id="downArr" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
          <polygon points="0 0, 8 3.5, 0 7" fill="#0d9488" />
        </marker>
      </defs>
      <rect x="0" y="0" width="600" height="225" rx="12" fill="#ffffff" />

      {/* Building */}
      <rect x="75" y="54" width="105" height="140" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
      <rect x="95" y="72" width="22" height="22" fill="#ffffff" stroke="#94a3b8" />
      <rect x="134" y="72" width="22" height="22" fill="#ffffff" stroke="#94a3b8" />
      <rect x="95" y="112" width="22" height="22" fill="#ffffff" stroke="#94a3b8" />
      <rect x="134" y="112" width="22" height="22" fill="#ffffff" stroke="#94a3b8" />

      {/* Ground */}
      <line x1="45" y1="194" x2="340" y2="194" stroke="#334155" strokeWidth="2.5" />

      {/* Height dimension */}
      <line x1="56" y1="54" x2="56" y2="194" stroke="#475569" strokeWidth="1.5" />
      <line x1="50" y1="54" x2="62" y2="54" stroke="#475569" strokeWidth="1.5" />
      <line x1="50" y1="194" x2="62" y2="194" stroke="#475569" strokeWidth="1.5" />
      <text x="48" y="128" textAnchor="end" fontSize="12" fontWeight="700" fill="#0f172a">
        h = {params.height} m
      </text>

      {/* Ball & Downward vector */}
      <circle cx="220" cy="54" r="9" fill="#0d9488" />
      <line x1="220" y1="65" x2="220" y2="112" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#downArr)" />
      <line x1="220" y1="115" x2="220" y2="188" stroke="#94a3b8" strokeWidth="1.8" strokeDasharray="5 4" />
      <text x="236" y="76" fontSize="12" fontWeight="700" fill="#0f766e">
        v₀ = {params.v0} m/s ↓
      </text>

      {/* Info box */}
      <rect x="370" y="62" width="195" height="104" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="386" y="88" fontSize="12" fontWeight="700" fill="#0f172a">Gerak Vertikal ke Bawah</text>
      <text x="386" y="112" fontSize="12" fill="#334155">• Ketinggian h = {params.height} m</text>
      <text x="386" y="134" fontSize="12" fill="#334155">• v₀ = {params.v0} m/s</text>
      <text x="386" y="156" fontSize="12" fill="#334155">• g = {params.g} m/s²</text>
    </svg>
  );
};
