import React from 'react';

export function LogoMark({ light = false, showMarathi = true }) {
  const strokeColor = light ? '#E8D59C' : '#9A7824';
  const textColor = light ? 'text-ivory-50' : 'text-navy-900';
  const subColor = light ? 'text-ivory-300/80' : 'text-navy-600';

  return (
    <div className="flex items-center gap-3 select-none">
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural arch */}
        <path
          d="M7 33V19C7 11.8203 12.8203 6 20 6C27.1797 6 33 11.8203 33 19V33"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Inner gentle smile arc */}
        <path
          d="M12.5 23.5C14.6 26.8 17.1 28.2 20 28.2C22.9 28.2 25.4 26.8 27.5 23.5"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Minimal baseline */}
        <line x1="5" y1="33" x2="35" y2="33" stroke={strokeColor} strokeWidth="1.2" />
      </svg>
      <div className="leading-none">
        <span className={`block font-serif text-xl sm:text-[1.35rem] font-semibold tracking-wide ${textColor}`}>
          The Dental Arc
        </span>
        {showMarathi && (
          <span className={`mt-1 block text-[10px] tracking-[0.14em] uppercase font-medium ${subColor}`}>
            द डेंटल आर्क · Andheri West
          </span>
        )}
      </div>
    </div>
  );
}
