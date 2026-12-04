import React from 'react';

export default function Logo({
  className = 'w-11',
  showText = false,
  dark = false,
}) {
  const titleColor = dark ? 'text-white' : 'text-[#16142A]';
  const subColor = dark ? 'text-[#C8BFF6]' : 'text-[#524F70]';

  return (
    <div className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="acGradLeft" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C2410C" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="acGradRight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#2D1B69" />
          </linearGradient>
        </defs>

        <path
          d="M55 150 C55 150, 35 150, 40 130 L85 40 C90 30, 110 30, 115 40 L100 70 L55 150 Z"
          fill="url(#acGradLeft)"
        />
        <path
          d="M115 40 L160 130 C165 150, 145 150, 145 150 L100 70 L115 40 Z"
          fill="url(#acGradRight)"
        />
        <rect x="68" y="108" width="64" height="20" rx="10" fill="#0284C7" />
      </svg>

      {showText && (
        <div className="leading-none">
          <span className={`block font-heading text-xl font-extrabold tracking-tight ${titleColor}`}>
            Academis
          </span>
          <span className={`mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] ${subColor}`}>
            Gestión Académica
          </span>
        </div>
      )}
    </div>
  );
}
