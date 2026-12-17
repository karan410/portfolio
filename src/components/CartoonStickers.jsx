import React from 'react';

export function StickyNote2026({ label = '2026', sub = '', className = '' }) {
  return (
    <div
      className={`sticker-pop relative inline-flex flex-col items-center justify-center bg-[#FCE76C] px-4 py-3.5 shadow-[0_12px_22px_rgba(21,23,27,0.16)] rounded-[6px] select-none ${className}`}
    >
      {/* Red pushpin */}
      <span className="w-3.5 h-3.5 rounded-full bg-[#D63A3A] shadow-[0_2px_4px_rgba(0,0,0,0.3)] -mt-5 mb-1 border border-white/60" />
      <span className="font-[family-name:var(--font-scribble)] text-lg font-bold text-[#1E1616] leading-none">
        {label}
      </span>
      {sub && (
        <span className="font-[family-name:var(--font-body)] text-[10px] font-semibold text-[#1E1616]/75 mt-0.5">
          {sub}
        </span>
      )}
    </div>
  );
}

export function DanglingSpider({ className = '' }) {
  return (
    <div className={`anim-spider inline-flex flex-col items-center pointer-events-none select-none ${className}`}>
      <svg width="46" height="86" viewBox="0 0 46 86" fill="none" aria-hidden="true">
        <line x1="23" y1="0" x2="23" y2="52" stroke="#1E1616" strokeWidth="1.8" strokeDasharray="3 2" />
        {/* Cute cartoon spider body */}
        <circle cx="23" cy="60" r="10" fill="#1E1616" />
        <circle cx="19" cy="61" r="3" fill="#FFFFFF" />
        <circle cx="27" cy="61" r="3" fill="#FFFFFF" />
        <circle cx="19.5" cy="61.5" r="1.4" fill="#1E1616" />
        <circle cx="26.5" cy="61.5" r="1.4" fill="#1E1616" />
        {/* Legs */}
        <path d="M14 55C7 51 5 46 3 44" stroke="#1E1616" strokeWidth="2" strokeLinecap="round" />
        <path d="M13 60C6 60 4 64 2 67" stroke="#1E1616" strokeWidth="2" strokeLinecap="round" />
        <path d="M15 66C9 70 7 75 6 78" stroke="#1E1616" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 55C39 51 41 46 43 44" stroke="#1E1616" strokeWidth="2" strokeLinecap="round" />
        <path d="M33 60C40 60 42 64 44 67" stroke="#1E1616" strokeWidth="2" strokeLinecap="round" />
        <path d="M31 66C37 70 39 75 40 78" stroke="#1E1616" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function StickerBcom({ className = '' }) {
  return (
    <div className={`sticker-pop inline-block select-none ${className}`} aria-label="B.Com '26 badge">
      <svg
        width="148"
        height="148"
        viewBox="0 0 220 220"
        className="w-full h-auto drop-shadow-[0_12px_18px_rgba(21,23,27,0.18)]"
      >
        <path
          d="M110 10C125 22 140 16 156 26C172 36 178 52 192 64C206 76 202 94 210 112C218 130 204 146 196 164C188 182 172 190 154 198C136 206 118 214 100 206C82 198 62 204 46 190C30 176 22 158 14 140C6 122 16 102 16 82C16 62 28 46 44 34C60 22 76 14 96 12C102 11 106 10 110 10Z"
          fill="#D63A3A"
          stroke="#FFFFFF"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <text
          x="110"
          y="104"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Bagel Fat One', cursive"
          fontSize="31"
        >
          B.COM &apos;26
        </text>
        <text
          x="110"
          y="135"
          textAnchor="middle"
          fill="#F5BD38"
          fontFamily="'Mansalva', cursive"
          fontSize="19"
        >
          GNDU Amritsar
        </text>
      </svg>
    </div>
  );
}

export function StickerGndu({ className = '' }) {
  return (
    <div className={`sticker-pop inline-block select-none ${className}`} aria-label="GNDU Amritsar">
      <svg
        width="176"
        height="128"
        viewBox="0 0 220 160"
        className="w-full h-auto drop-shadow-[0_12px_18px_rgba(21,23,27,0.18)]"
      >
        <path
          d="M36 26C72 10 148 10 184 26C212 38 216 118 184 134C148 152 72 152 36 134C4 118 8 38 36 26Z"
          fill="#5E8883"
          stroke="#FFFFFF"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M110 22L114 32L125 33L117 40L119 51L110 45L101 51L103 40L95 33L106 32Z"
          fill="#F5BD38"
        />
        <text
          x="110"
          y="85"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Bagel Fat One', cursive"
          fontSize="35"
        >
          GNDU
        </text>
        <text
          x="110"
          y="108"
          textAnchor="middle"
          fill="#F5BD38"
          fontFamily="'DynaPuff', cursive"
          fontWeight="700"
          fontSize="15"
        >
          AMRITSAR
        </text>
        <text
          x="110"
          y="128"
          textAnchor="middle"
          fill="#F7F6F2"
          fontFamily="'Mansalva', cursive"
          fontSize="14"
        >
          Social Media Co-Head
        </text>
      </svg>
    </div>
  );
}

export function StickerCaIntern({ className = '' }) {
  return (
    <div className={`sticker-pop inline-block select-none ${className}`} aria-label="CA Intern Audited badge">
      <svg
        width="156"
        height="164"
        viewBox="0 0 210 220"
        className="w-full h-auto drop-shadow-[0_12px_18px_rgba(21,23,27,0.18)]"
      >
        <path
          d="M20 34C28 16 44 16 54 24C64 12 82 12 92 22C104 10 122 10 132 22C144 12 162 12 172 24C186 20 198 32 194 50C202 68 202 150 194 172C198 190 184 202 170 196C158 208 140 208 130 196C118 208 100 208 90 196C78 208 60 208 50 196C34 202 20 188 22 170C12 146 12 68 20 34Z"
          fill="#F7F6F2"
          stroke="#FFFFFF"
          strokeWidth="8"
        />
        <rect x="34" y="42" width="142" height="28" rx="14" fill="#1E1616" />
        <text x="105" y="61" textAnchor="middle" fill="#F5BD38" fontFamily="'DynaPuff', cursive" fontWeight="700" fontSize="14">
          CA INTERN
        </text>
        <text x="105" y="100" textAnchor="middle" fill="#1E1616" fontFamily="'Fredoka', sans-serif" fontWeight="700" fontSize="18">
          GST • TALLY
        </text>
        <text x="105" y="123" textAnchor="middle" fill="#1E1616" fontFamily="'Fredoka', sans-serif" fontWeight="700" fontSize="18">
          EXCEL PRO
        </text>
        <rect x="34" y="139" width="142" height="38" rx="19" fill="#D63A3A" />
        <text x="105" y="166" textAnchor="middle" fill="#FFFFFF" fontFamily="'Bagel Fat One', cursive" fontSize="22">
          AUDITED!
        </text>
      </svg>
    </div>
  );
}

export function StickerReels({ className = '' }) {
  return (
    <div className={`sticker-pop inline-block select-none ${className}`} aria-label="9:16 Boss">
      <svg
        width="176"
        height="122"
        viewBox="0 0 220 150"
        className="w-full h-auto drop-shadow-[0_12px_18px_rgba(21,23,27,0.18)]"
      >
        <path
          d="M28 32C62 12 162 10 192 32C214 48 214 106 188 126C156 144 64 146 30 124C6 106 6 48 28 32Z"
          fill="#1E1616"
          stroke="#FFFFFF"
          strokeWidth="9"
        />
        <rect x="42" y="28" width="136" height="24" rx="12" fill="#F5BD38" />
        <path
          d="M54 28L70 28L58 52L42 52Z M88 28L104 28L92 52L76 52Z M122 28L138 28L126 52L110 52Z M156 28L172 28L160 52L144 52Z"
          fill="#1E1616"
        />
        <text x="110" y="92" textAnchor="middle" fill="#FFFFFF" fontFamily="'Bagel Fat One', cursive" fontSize="28">
          9:16 BOSS
        </text>
        <text x="110" y="118" textAnchor="middle" fill="#E8B88A" fontFamily="'Mansalva', cursive" fontSize="16">
          Concept → Cut → Post
        </text>
      </svg>
    </div>
  );
}

export function StickerHire({ className = '' }) {
  return (
    <div className={`sticker-pop inline-block select-none ${className}`} aria-label="Hire Karan">
      <svg
        width="228"
        height="92"
        viewBox="0 0 280 110"
        className="w-full h-auto drop-shadow-[0_12px_18px_rgba(21,23,27,0.18)]"
      >
        <path
          d="M42 18C92 6 196 6 240 20C272 30 272 80 238 92C192 106 88 104 40 90C8 80 10 28 42 18Z"
          fill="#F5BD38"
          stroke="#FFFFFF"
          strokeWidth="8"
        />
        <text x="140" y="56" textAnchor="middle" fill="#1E1616" fontFamily="'Bagel Fat One', cursive" fontSize="30">
          HIRE KARAN!
        </text>
        <text x="140" y="80" textAnchor="middle" fill="#9E1F28" fontFamily="'Fredoka', sans-serif" fontWeight="600" fontSize="13">
          Open for Creative Internships
        </text>
      </svg>
    </div>
  );
}

export function CanvaIconBadge({ size = 84 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-label="Canva"
      className="drop-shadow-[0_12px_18px_rgba(21,23,27,0.18)]"
    >
      <defs>
        <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="55%" stopColor="#4A6CF7" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="url(#canvaGrad)" stroke="#FFFFFF" strokeWidth="10" />
      <text
        x="100"
        y="116"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="'Shrikhand', serif"
        fontSize="44"
      >
        Canva
      </text>
    </svg>
  );
}

export function DoodleLoopArrow({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 26C52 10 86 22 86 52C86 78 52 84 44 64C36 46 66 36 82 62C92 78 88 98 78 108"
        stroke="#1E1616"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M66 96L78 110L95 100"
        stroke="#1E1616"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleBurst({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path d="M12 30L34 38" stroke="#1E1616" strokeWidth="5" strokeLinecap="round" />
      <path d="M24 12L42 30" stroke="#F4257B" strokeWidth="5" strokeLinecap="round" />
      <path d="M8 52L32 50" stroke="#1E1616" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function DoodleWavyUnderline({ className = '' }) {
  return (
    <svg viewBox="0 0 260 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 12C24 4 42 20 62 12C82 4 100 20 120 12C140 4 158 20 178 12C198 4 216 20 236 12C245 8 252 10 256 12"
        stroke="#F4257B"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
