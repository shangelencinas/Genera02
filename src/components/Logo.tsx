import React, { useState } from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

const OFFICIAL_LOGO_URL =
  'https://generamx.com/wp-content/uploads/2026/11/LOGO-GENERA-AUTOMOTRIZ.webp';
const FOOTER_LOGO_URL =
  'https://generamx.com/wp-content/uploads/2026/10/LOGO-GENERA-AUTOMOTRIZ-_-Bco_1.png';

export const GeneraLogo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const [imgError, setImgError] = useState(false);
  const primaryText = variant === 'dark' ? '#0B2241' : '#FFFFFF';
  const accentBlue = variant === 'dark' ? '#1A73E8' : '#38A3FF';
  const subText = variant === 'dark' ? '#163763' : '#CBD5E1';

  if (variant === 'dark' && !imgError) {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Genera Automotriz"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-[180.984px] h-[64px] object-contain"
        />
      </div>
    );
  }

  if (variant === 'light' && !imgError) {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        <img
          src={FOOTER_LOGO_URL}
          alt="Genera Automotriz"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-[200.344px] h-[70px] object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      {/* Wordmark + Stylized Tire Mark */}
      <svg
        viewBox="0 0 218 54"
        className="h-10 sm:h-11 w-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Genera Automotriz"
      >
        {/* G */}
        <path
          d="M17.5 14C10.5 14 5.5 19.2 5.5 26C5.5 32.8 10.5 38 17.8 38C23.5 38 27.6 34.8 28.4 29.3H18.2V24.8H33.2V27C33.2 35.8 26.8 42.5 17.7 42.5C7.9 42.5 0.5 35.4 0.5 26C0.5 16.6 7.9 9.5 17.6 9.5C23.7 9.5 28.8 12.1 31.6 16.5L27.1 19.3C25.1 16 21.7 14 17.5 14Z"
          fill={primaryText}
        />
        {/* E */}
        <path
          d="M38.5 10.2H57.5V14.8H43.6V23.4H55.8V27.9H43.6V37.2H58V41.8H38.5V10.2Z"
          fill={primaryText}
        />
        {/* N */}
        <path
          d="M64.2 10.2H69.3L84.2 32.5V10.2H89.1V41.8H84.3L69.1 19.1V41.8H64.2V10.2Z"
          fill={primaryText}
        />
        {/* E */}
        <path
          d="M96.2 10.2H115.2V14.8H101.3V23.4H113.5V27.9H101.3V37.2H115.7V41.8H96.2V10.2Z"
          fill={primaryText}
        />
        {/* R */}
        <path
          d="M122.2 10.2H134.8C141.7 10.2 146 13.9 146 19.8C146 24.3 143.4 27.6 139.1 28.9L147 41.8H141.1L133.9 29.7H127.3V41.8H122.2V10.2ZM134.4 25.3C138.6 25.3 140.9 23.3 140.9 19.8C140.9 16.3 138.6 14.5 134.4 14.5H127.3V25.3H134.4Z"
          fill={primaryText}
        />
        {/* Stylized A + blue swoosh */}
        <path
          d="M150.2 41.8L162.8 10.2H167.8L180.4 41.8H174.9L165.3 16.9L155.7 41.8H150.2Z"
          fill={primaryText}
        />
        <path
          d="M157 32.2L166.2 26.8L174.2 31.2L166.4 29.6L157 32.2Z"
          fill={accentBlue}
        />
        {/* Tire Ring Graphic on Right */}
        <g transform="translate(174, 4)">
          <path
            d="M12 3.5C23.5 3.5 32.8 12.8 32.8 24.3C32.8 35.8 23.5 45.1 12 45.1"
            stroke={primaryText}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M14 8.5C22.6 8.5 29.6 15.5 29.6 24.3C29.6 33.1 22.6 40.1 14 40.1"
            stroke={accentBlue}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="4.5 3.2"
          />
          <path
            d="M27.5 10.5L35 5.5M32.5 17.5L40 15.5M33.5 25.5L41 25.5M31.5 33.5L38.5 36.5"
            stroke={accentBlue}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
        {/* AUTOMOTRIZ subtitle + speed bars */}
        <text
          x="52"
          y="51"
          fill={subText}
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="9.2"
          fontWeight="800"
          letterSpacing="2.4"
        >
          AUTOMOTRIZ
        </text>
        <path d="M137 46H144L142 51H135L137 46Z" fill={accentBlue} />
        <path d="M146.5 46H153.5L151.5 51H144.5L146.5 46Z" fill={accentBlue} />
        <path d="M156 46H163L161 51H154L156 46Z" fill={primaryText} />
      </svg>
    </div>
  );
};
