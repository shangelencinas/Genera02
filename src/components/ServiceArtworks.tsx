import React from 'react';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.031 2C6.508 2 2.031 6.477 2.031 12c0 1.766.462 3.49 1.339 5.012L2 22l5.121-1.343A9.953 9.953 0 0 0 12.031 22c5.523 0 10-4.477 10-10s-4.477-10-10-10Zm5.833 14.122c-.245.691-1.425 1.32-1.969 1.396-.503.071-1.157.101-1.869-.126-.431-.138-.985-.324-1.693-.63-2.976-1.285-4.918-4.287-5.067-4.486-.148-.199-1.21-1.61-1.21-3.071s.765-2.18 1.037-2.478c.272-.297.593-.372.791-.372.198 0 .396.002.569.01.182.009.427-.069.668.51.247.595.841 2.054.915 2.203.074.149.124.322.025.52-.099.199-.148.323-.297.496-.148.174-.312.388-.445.52-.149.149-.304.31-.131.608.173.297.771 1.272 1.656 2.06 1.138 1.015 2.097 1.33 2.394 1.479.297.148.47.124.644-.074.173-.199.742-.866.94-1.163.198-.297.396-.248.668-.149.272.1 1.732.817 2.029.966.297.149.495.223.569.347.074.124.074.718-.171 1.409Z" />
  </svg>
);

export const MecanicaArtwork: React.FC = () => (
  <svg
    viewBox="0 0 480 320"
    className="w-full h-full object-cover"
    preserveAspectRatio="xMidYMid slice"
    aria-label="Ilustración técnica de mecánica general"
  >
    <defs>
      <linearGradient id="mec-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0C1726" />
        <stop offset="55%" stopColor="#172A45" />
        <stop offset="100%" stopColor="#0B1320" />
      </linearGradient>
      <radialGradient id="mec-glow" cx="55%" cy="42%" r="55%">
        <stop offset="0%" stopColor="#2E9BFF" stopOpacity="0.32" />
        <stop offset="60%" stopColor="#1D6FE8" stopOpacity="0.08" />
        <stop offset="100%" stopColor="#0C1726" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="metal-silver" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E2E8F0" />
        <stop offset="45%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <linearGradient id="metal-dark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </defs>

    <rect width="480" height="320" fill="url(#mec-bg)" />
    <rect width="480" height="320" fill="url(#mec-glow)" />

    {/* Subtle workshop grid */}
    <g stroke="#38BDF8" strokeOpacity="0.08" strokeWidth="1">
      <line x1="0" y1="64" x2="480" y2="64" />
      <line x1="0" y1="128" x2="480" y2="128" />
      <line x1="0" y1="192" x2="480" y2="192" />
      <line x1="96" y1="0" x2="96" y2="320" />
      <line x1="192" y1="0" x2="192" y2="320" />
      <line x1="288" y1="0" x2="288" y2="320" />
      <line x1="384" y1="0" x2="384" y2="320" />
    </g>

    {/* Precision Engine Block & Timing Gears */}
    <g transform="translate(86, 36)">
      {/* Engine Valve Cover */}
      <rect x="34" y="24" width="240" height="170" rx="16" fill="url(#metal-dark)" stroke="#475569" strokeWidth="2" />
      <rect x="50" y="38" width="208" height="36" rx="8" fill="#1E293B" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* 4 Ignition Coils */}
      {[72, 118, 164, 210].map((cx) => (
        <g key={cx}>
          <rect x={cx} y="44" width="26" height="24" rx="4" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
          <rect x={cx + 5} y="48" width="16" height="8" rx="2" fill="#2563EB" />
          <circle cx={cx + 13} cy="62" r="2.5" fill="#94A3B8" />
        </g>
      ))}

      {/* Timing Pulleys / Cam Gears */}
      <g transform="translate(105, 134)">
        <circle cx="0" cy="0" r="38" fill="#1E293B" stroke="url(#metal-silver)" strokeWidth="5" />
        <circle cx="0" cy="0" r="24" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="9" fill="url(#metal-silver)" />
        <line x1="-24" y1="0" x2="24" y2="0" stroke="#64748B" strokeWidth="3" />
        <line x1="0" y1="-24" x2="0" y2="24" stroke="#64748B" strokeWidth="3" />
      </g>

      <g transform="translate(202, 134)">
        <circle cx="0" cy="0" r="32" fill="#1E293B" stroke="url(#metal-silver)" strokeWidth="4.5" />
        <circle cx="0" cy="0" r="19" fill="#0F172A" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="0" cy="0" r="7.5" fill="url(#metal-silver)" />
        <line x1="-18" y1="-10" x2="18" y2="10" stroke="#64748B" strokeWidth="2.5" />
        <line x1="18" y1="-10" x2="-18" y2="10" stroke="#64748B" strokeWidth="2.5" />
      </g>

      {/* Timing Belt Path */}
      <path
        d="M72 114 C90 88, 125 88, 154 96 L216 102 C240 112, 240 156, 212 166 L102 172 C74 166, 62 138, 72 114 Z"
        fill="none"
        stroke="#020617"
        strokeWidth="6"
      />
      <path
        d="M72 114 C90 88, 125 88, 154 96 L216 102 C240 112, 240 156, 212 166 L102 172 C74 166, 62 138, 72 114 Z"
        fill="none"
        stroke="#38BDF8"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeDasharray="6 4"
      />

      {/* Inspection Light Beam */}
      <polygon points="285,12 248,118 320,136" fill="#60A5FA" fillOpacity="0.14" />
      <circle cx="292" cy="18" r="10" fill="#E0F2FE" fillOpacity="0.85" />
    </g>
  </svg>
);

export const SuspensionArtwork: React.FC = () => (
  <svg
    viewBox="0 0 480 320"
    className="w-full h-full object-cover"
    preserveAspectRatio="xMidYMid slice"
    aria-label="Ilustración técnica de suspensión automotriz"
  >
    <defs>
      <linearGradient id="susp-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#111827" />
        <stop offset="50%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#090D16" />
      </linearGradient>
      <radialGradient id="susp-glow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#090D16" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="spring-steel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#94A3B8" />
        <stop offset="50%" stopColor="#F1F5F9" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <linearGradient id="strut-blue" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#1D4ED8" />
        <stop offset="50%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </linearGradient>
    </defs>

    <rect width="480" height="320" fill="url(#susp-bg)" />
    <rect width="480" height="320" fill="url(#susp-glow)" />

    {/* Wheel Well Arch Backdrop */}
    <path
      d="M40 270 C40 90, 440 90, 440 270"
      fill="none"
      stroke="#334155"
      strokeWidth="22"
      strokeOpacity="0.4"
    />

    {/* Control Arm (Horquilla) */}
    <path
      d="M84 214 L235 196 L248 222 L106 244 Z"
      fill="#334155"
      stroke="#64748B"
      strokeWidth="2"
    />
    <circle cx="102" cy="228" r="11" fill="#0F172A" stroke="#94A3B8" strokeWidth="3" />
    <circle cx="238" cy="208" r="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="3" />

    {/* Strut Tower & Top Mount */}
    <rect x="206" y="22" width="72" height="18" rx="6" fill="#475569" stroke="#CBD5E1" strokeWidth="1.5" />
    <circle cx="220" cy="31" r="4" fill="#0F172A" />
    <circle cx="264" cy="31" r="4" fill="#0F172A" />

    {/* Damper Shaft & Body */}
    <rect x="234" y="40" width="16" height="82" fill="url(#spring-steel)" />
    <rect x="224" y="102" width="36" height="122" rx="6" fill="url(#strut-blue)" stroke="#93C5FD" strokeOpacity="0.4" strokeWidth="1.5" />

    {/* Heavy Coil Spring Coils */}
    <g fill="none" stroke="url(#spring-steel)" strokeWidth="11" strokeLinecap="round">
      <path d="M204 62 C220 54, 264 54, 280 64" />
      <path d="M200 84 C218 76, 266 76, 284 86" />
      <path d="M198 106 C218 98, 266 98, 286 108" />
      <path d="M200 128 C218 120, 266 120, 284 130" />
      <path d="M204 150 C220 142, 264 142, 280 152" />
    </g>

    {/* Spring Perch */}
    <rect x="204" y="156" width="76" height="10" rx="4" fill="#475569" stroke="#94A3B8" strokeWidth="1.5" />

    {/* Brake Hub & Knuckle Silhouette on Right */}
    <g transform="translate(324, 178)">
      <circle cx="0" cy="0" r="58" fill="#1E293B" stroke="#64748B" strokeWidth="3" />
      <circle cx="0" cy="0" r="42" fill="#0F172A" stroke="#475569" strokeWidth="2" />
      <circle cx="0" cy="0" r="18" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
    </g>

    {/* Tie Rod / Stabilizer Link */}
    <line x1="258" y1="196" x2="324" y2="188" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
    <circle cx="258" cy="196" r="6" fill="#3B82F6" />
  </svg>
);
