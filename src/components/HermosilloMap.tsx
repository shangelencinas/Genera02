import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';

export const HermosilloMap: React.FC = () => {
  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Genera+Automotriz+Hermosillo+Sonora';

  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir ubicación de Genera Automotriz en Google Maps"
      className="group relative block w-full h-56 sm:h-64 lg:h-full min-h-[225px] rounded-xl overflow-hidden border border-[#DCE5F2] bg-[#EDF2F7] shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Clean Stylized Street Map Vector matching reference */}
      <svg
        viewBox="0 0 420 280"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="420" height="280" fill="#F1F5F9" />

        {/* City Blocks */}
        <g fill="#E4EBF3">
          <rect x="18" y="18" width="76" height="54" rx="4" />
          <rect x="108" y="16" width="84" height="58" rx="4" />
          <rect x="208" y="20" width="96" height="52" rx="4" />
          <rect x="318" y="18" width="84" height="54" rx="4" />

          <rect x="16" y="88" width="78" height="68" rx="4" />
          <rect x="110" y="90" width="80" height="64" rx="4" />
          <rect x="208" y="88" width="96" height="66" rx="4" />
          <rect x="320" y="88" width="82" height="66" rx="4" />

          <rect x="18" y="172" width="76" height="84" rx="4" />
          <rect x="112" y="172" width="78" height="84" rx="4" />
          <rect x="208" y="172" width="96" height="84" rx="4" />
          <rect x="320" y="172" width="82" height="84" rx="4" />
        </g>

        {/* Secondary Streets */}
        <g stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round">
          <line x1="0" y1="80" x2="420" y2="82" />
          <line x1="0" y1="164" x2="420" y2="162" />
          <line x1="100" y1="0" x2="102" y2="280" />
          <line x1="200" y1="0" x2="200" y2="280" />
          <line x1="312" y1="0" x2="312" y2="280" />
        </g>

        {/* Main Boulevard Diagonal + Arterial */}
        <path
          d="M-10 42 L200 132 L430 228"
          stroke="#CBD5E1"
          strokeWidth="12"
          fill="none"
        />
        <path
          d="M-10 42 L200 132 L430 228"
          stroke="#FFFFFF"
          strokeWidth="8"
          fill="none"
        />
        <path
          d="M150 285 L220 -10"
          stroke="#CBD5E1"
          strokeWidth="10"
          fill="none"
        />
        <path
          d="M150 285 L220 -10"
          stroke="#FFFFFF"
          strokeWidth="6"
          fill="none"
        />

        {/* Subtle Park Patch */}
        <path d="M225 180 L282 180 L282 232 L225 232 Z" fill="#DDF3E4" rx="4" />

        {/* Street Labels */}
        <text
          x="36"
          y="76"
          fill="#64748B"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="DM Sans, sans-serif"
          transform="rotate(22 36 76)"
        >
          Blvd. Solidaridad
        </text>
        <text
          x="212"
          y="158"
          fill="#64748B"
          fontSize="8"
          fontWeight="500"
          fontFamily="DM Sans, sans-serif"
        >
          Av. Reforma
        </text>
      </svg>

      {/* Center Blue Pin + Label Badge matching screenshot */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="inline-flex items-center gap-2 bg-[#1D6FE8] text-white px-3.5 py-2 rounded-lg shadow-lg shadow-blue-900/20 group-hover:bg-[#155CC7] transition-colors">
          <MapPin className="w-4 h-4 shrink-0 fill-white/25" />
          <span className="font-display text-xs sm:text-[13px] font-bold whitespace-nowrap">
            Genera Automotriz
          </span>
        </div>
      </div>

      {/* Subtle Bottom-Right Map Link Hint */}
      <div className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-white/95 backdrop-blur-sm text-[#0F2440] text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-sm border border-slate-200/80 group-hover:text-[#1D6FE8] transition-colors">
        <span>Ver en Maps</span>
        <ExternalLink className="w-3 h-3" />
      </div>
    </a>
  );
};
