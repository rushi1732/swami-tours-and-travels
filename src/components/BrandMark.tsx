import React from "react";

interface BrandMarkProps {
  className?: string;
  size?: number;
}

export function BrandMark({ className = "", size = 38 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer octagonal / architectural crest */}
      <polygon
        points="24,2 40,8.5 46,24 40,39.5 24,46 8,39.5 2,24 8,8.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      <polygon
        points="24,6 37,11.4 42,24 37,36.6 24,42 11,36.6 6,24 11,11.4"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.35"
      />
      {/* Stylized Konkan horizon & road arc + S monogram geometry */}
      <path
        d="M16.5 19.5C16.5 16.5 19.8 14.5 24 14.5C28.4 14.5 31 16.4 31 18.8C31 23.6 16.8 22.8 16.8 28.4C16.8 31.2 19.9 33.4 24.2 33.4C28.5 33.4 31.4 31.5 31.4 28.6"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M12 36.2C18.5 34.4 29.5 34.4 36 36.2"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
    </svg>
  );
}
