import React from 'react';

interface CasuloLogoProps {
  variant?: 'light' | 'dark' | 'color';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}

export const CasuloLogo: React.FC<CasuloLogoProps> = ({
  variant = 'light',
  className = '',
  size = 'md',
  showTagline = true,
}) => {
  const isDarkBg = variant === 'light'; // Light logo for dark background
  const primaryColor = isDarkBg ? '#ffffff' : '#0a4275';
  const accentColor = isDarkBg ? '#38bdf8' : '#0284c7';
  const taglineColor = isDarkBg ? '#94a3b8' : '#64748b';

  // Size configurations
  const dimensions = {
    sm: { height: 36, symbolWidth: 32, textSize: 16, taglineSize: 6 },
    md: { height: 48, symbolWidth: 42, textSize: 22, taglineSize: 7.5 },
    lg: { height: 64, symbolWidth: 54, textSize: 28, taglineSize: 9.5 },
    xl: { height: 80, symbolWidth: 68, textSize: 36, taglineSize: 12 },
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official Casulo Cocoon/Shell Organic Wave Symbol */}
      <svg
        viewBox="0 0 120 140"
        className="flex-shrink-0 transition-transform duration-300 hover:scale-105"
        style={{ height: dimensions.height, width: 'auto' }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`casuloGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="100%" stopColor={isDarkBg ? '#0284c7' : '#0369a1'} />
          </linearGradient>
        </defs>

        {/* 11 Horizontal layered fluid waves forming the cocoon/oval */}
        <path
          d="M 68 8 C 88 18, 92 30, 80 34 C 68 38, 54 28, 62 14 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
        <path
          d="M 52 20 C 80 20, 100 32, 94 44 C 88 52, 60 40, 48 30 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
        <path
          d="M 38 32 C 78 30, 108 44, 104 56 C 100 66, 62 52, 34 44 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
        <path
          d="M 28 46 C 74 44, 114 56, 112 68 C 110 78, 58 64, 24 58 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
        <path
          d="M 20 60 C 72 58, 118 68, 116 80 C 114 90, 52 76, 16 72 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
        <path
          d="M 14 74 C 70 72, 118 80, 116 92 C 114 102, 48 88, 12 86 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
        <path
          d="M 12 88 C 66 86, 114 92, 112 104 C 110 114, 42 100, 12 100 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
        <path
          d="M 14 102 C 60 100, 106 104, 102 116 C 98 124, 38 112, 16 114 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
        <path
          d="M 18 116 C 54 114, 94 116, 90 126 C 86 134, 34 124, 22 126 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
        <path
          d="M 26 128 C 50 126, 80 126, 76 134 C 72 140, 32 134, 30 136 Z"
          fill={`url(#casuloGrad-${variant})`}
        />
      </svg>

      {/* Official Casulo Typography */}
      <div className="flex flex-col">
        <div 
          className="font-display font-light tracking-[0.22em] uppercase leading-none"
          style={{ 
            color: primaryColor, 
            fontSize: dimensions.textSize,
            fontWeight: 700
          }}
        >
          <span>CAS</span>
          <span style={{ color: accentColor }}>U</span>
          <span>LO</span>
        </div>
        
        {showTagline && (
          <div
            className="tracking-[0.38em] uppercase font-sans font-medium text-[9px] mt-1 text-cyan-400"
            style={{ 
              color: isDarkBg ? '#38bdf8' : '#0284c7',
              fontSize: dimensions.taglineSize 
            }}
          >
            RESSIGNIFICANDO VIDAS
          </div>
        )}
      </div>
    </div>
  );
};
