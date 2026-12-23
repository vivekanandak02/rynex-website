import React, { useId } from "react";

interface RynexLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function RynexLogo({
  className = "",
  showWordmark = true,
  size = "md",
}: RynexLogoProps) {
  const uid = useId().replace(/:/g, "");
  const goldLight = `velGoldL-${uid}`;
  const goldDark = `velGoldD-${uid}`;
  const goldRing = `velGoldR-${uid}`;
  const blueWing = `velBlueW-${uid}`;
  const blueGlow = `velBlueG-${uid}`;

  const iconSize = size === "lg" ? 52 : size === "sm" ? 36 : 44;

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {/* Unique Free-Form Sculpted R + Murugan Vel Emblem (Gold & Blue, no boxy frame) */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_14px_rgba(57,139,255,0.35)]"
      >
        <defs>
          {/* Left Facet Metallic Gold */}
          <linearGradient
            id={goldLight}
            x1="14"
            y1="3"
            x2="28"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF8D6" />
            <stop offset="35%" stopColor="#F7D05A" />
            <stop offset="75%" stopColor="#D69E18" />
            <stop offset="100%" stopColor="#9A6B06" />
          </linearGradient>

          {/* Right Facet Burnished Gold (for 3D Vel bevel) */}
          <linearGradient
            id={goldDark}
            x1="22"
            y1="4"
            x2="34"
            y2="46"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F3C644" />
            <stop offset="55%" stopColor="#C88A10" />
            <stop offset="100%" stopColor="#7C5004" />
          </linearGradient>

          {/* Gold Trim */}
          <linearGradient
            id={goldRing}
            x1="12"
            y1="22"
            x2="52"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF3B8" />
            <stop offset="50%" stopColor="#E6B232" />
            <stop offset="100%" stopColor="#A67208" />
          </linearGradient>

          {/* Royal-to-Electric Blue R Aerodynamic Wing */}
          <linearGradient
            id={blueWing}
            x1="24"
            y1="16"
            x2="56"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#7CC4FF" />
            <stop offset="45%" stopColor="#398BFF" />
            <stop offset="100%" stopColor="#1740A8" />
          </linearGradient>

          {/* Soft Blue Halo Behind Vel */}
          <radialGradient
            id={blueGlow}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(26 22) rotate(90) scale(22)"
          >
            <stop offset="0%" stopColor="#398BFF" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#398BFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Atmospheric Blue Aura */}
        <circle cx="26" cy="22" r="22" fill={`url(#${blueGlow})`} />

        {/* Sweeping Blue Crescent Halo behind the Vel */}
        <path
          d="M12.5 34C8.8 26.5 10.6 16.5 18 11.2"
          stroke={`url(#${blueWing})`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
        <path
          d="M41.5 13C46.5 16.8 49.5 22.8 49.2 29.5"
          stroke={`url(#${blueWing})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />

        {/* R Loop & Sweeping Leg in Electric/Royal Blue with Gold Inner Edge */}
        <path
          d="M25.5 25.5H37.8C44.8 25.5 49.6 29.4 49.6 35.1C49.6 39.8 46.2 43.2 40.7 44.3L53.5 57.5H44.6L33 45H26.5V39.6H36.6C40.5 39.6 42.8 37.9 42.8 35.1C42.8 32.3 40.5 30.7 36.6 30.7H25.5V25.5Z"
          fill={`url(#${blueWing})`}
        />
        {/* Crisp Gold Rim Accent on R Loop */}
        <path
          d="M27.5 25.5H37.8C44.8 25.5 49.6 29.4 49.6 35.1C49.6 39.5 46.6 42.8 41.5 44.1L53.2 56.8"
          stroke={`url(#${goldRing})`}
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* Murugan Vel Leaf Spearhead — Left Sunlit Gold Facet */}
        <path
          d="M22.5 3.5C22.5 3.5 14.2 12.2 14.2 18.2C14.2 21.8 17.6 24.4 22.5 25.2V3.5Z"
          fill={`url(#${goldLight})`}
        />
        {/* Murugan Vel Leaf Spearhead — Right Burnished Gold Facet */}
        <path
          d="M22.5 3.5C22.5 3.5 30.8 12.2 30.8 18.2C30.8 21.8 27.4 24.4 22.5 25.2V3.5Z"
          fill={`url(#${goldDark})`}
        />

        {/* Twin Flared Vel Cross-Guards (Gold + Blue Gem Core) */}
        <path
          d="M15.2 25.8C17.6 27.3 20.1 27.8 22.5 27.8C24.9 27.8 27.4 27.3 29.8 25.8L28.5 28.4H16.5L15.2 25.8Z"
          fill={`url(#${goldLight})`}
        />
        <circle cx="22.5" cy="21.4" r="1.6" fill="#60A5FA" />

        {/* Vertical Vel Shaft / R Spine in Gold */}
        <path
          d="M20.2 28.4H24.8V54.2L22.5 59.8L20.2 54.2V28.4Z"
          fill={`url(#${goldLight})`}
        />
      </svg>

      {showWordmark && (
        <span className="inline-flex flex-col leading-none">
          <span className="font-[family-name:var(--font-brand)] text-lg font-extrabold tracking-[0.26em] sm:text-xl">
            <span className="bg-gradient-to-b from-[#FFF8D6] via-[#F7D05A] to-[#C68E17] bg-clip-text text-transparent">
              R
            </span>
            <span className="bg-gradient-to-r from-white via-[#E2EEFF] to-[#60A5FA] bg-clip-text text-transparent">
              YNEX
            </span>
          </span>
          <span className="mt-1 h-[1.5px] w-full rounded-full bg-gradient-to-r from-[#F7D05A] via-[#398BFF] to-transparent opacity-80" />
        </span>
      )}
    </span>
  );
}
