import React from 'react';

interface QodeasyLogoProps {
  className?: string;
  size?: number;
}

export const QodeasyLogo: React.FC<QodeasyLogoProps> = ({ className = '', size = 32 }) => {
  // Unique clip id to avoid collision when rendered multiple times
  const clipId = React.useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <clipPath id={`qodeasy-circle-clip-${clipId}`}>
          <circle cx="16" cy="16" r="16" />
        </clipPath>
      </defs>
      <g clipPath={`url(#qodeasy-circle-clip-${clipId})`}>
        <rect x="0" y="0" width="16" height="16" fill="#3478F6" />
        <rect x="16" y="0" width="16" height="16" fill="#EA4335" />
        <rect x="0" y="16" width="16" height="16" fill="#FBBC05" />
        <rect x="16" y="16" width="16" height="16" fill="#34A853" />
      </g>
      <path
        d="M13.5 10.5L8.5 16L13.5 21.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 10.5L23.5 16L18.5 21.5"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
