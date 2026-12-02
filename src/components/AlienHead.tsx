interface AlienHeadProps {
  className?: string;
}

export function AlienHead({ className }: AlienHeadProps) {
  return (
    <>
      <svg
        viewBox="0 0 120 120"
        className={`w-24 h-24 sm:w-32 sm:h-32 fade-up ${className ?? ''}`}
        style={{ transitionDelay: '250ms' }}
        aria-label="Cabeça de alienígena"
        role="img"
      >
        <defs>
          <radialGradient id="alienGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8a4dff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8a4dff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Brilho atrás da cabeça */}
        <circle cx="60" cy="62" r="44" fill="url(#alienGlow)" />

        {/* Cabeça */}
        <ellipse cx="60" cy="60" rx="34" ry="38" fill="#0f172a" stroke="#4df3ff" strokeWidth="2" />

        {/* Pescoço */}
        <path d="M54 98 Q60 108 66 98" fill="none" stroke="#4df3ff" strokeWidth="2" strokeLinecap="round" />

        {/* Olhos (fundo branco) */}
        <circle cx="46" cy="52" r="9" fill="#e6f6fb" />
        <circle cx="74" cy="52" r="9" fill="#e6f6fb" />

        {/* Pupilas (que se movem) */}
        <circle
          id="pupilLeft"
          cx="46"
          cy="52"
          r="3.5"
          fill="#040914"
          style={{ animation: 'lookLeft 4s ease-in-out infinite' }}
        />
        <circle
          id="pupilRight"
          cx="74"
          cy="52"
          r="3.5"
          fill="#040914"
          style={{ animation: 'lookRight 4s ease-in-out infinite' }}
        />

        {/* Boca */}
        <path d="M52 72 Q60 78 68 72" fill="none" stroke="#4df3ff" strokeWidth="2" strokeLinecap="round" />

        {/* Sombras sutis */}
        <ellipse cx="60" cy="92" rx="24" ry="6" fill="#000" fillOpacity="0.25" />
      </svg>

      <style>{`
        @keyframes lookLeft {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(-2px, -1px); }
          75% { transform: translate(2px, 1px); }
        }
        @keyframes lookRight {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(2px, -1px); }
          75% { transform: translate(-2px, 1px); }
        }
      `}</style>
    </>
  );
}
