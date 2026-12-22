import React from 'react';

interface AreaScriptLogoProps {
  className?: string;
}

/**
 * Clean geometric monogram inspired by precision spatial planes and engineering grids.
 */
export const AreaScriptLogo: React.FC<AreaScriptLogoProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M12 2.25L21 7.4V16.6L12 21.75L3 16.6V7.4L12 2.25Z"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12 7.5L16.75 15.75H7.25L12 7.5Z"
          fill="#2B7FFF"
        />
        <path
          d="M12 2.25V7.5"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-[17px] font-semibold tracking-[-0.03em] text-white">
        AreaScript
      </span>
    </span>
  );
};
