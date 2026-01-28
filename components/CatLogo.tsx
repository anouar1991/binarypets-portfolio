"use client";

interface CatLogoProps {
  className?: string;
  size?: number;
}

/**
 * BinaryPets Cat Mascot SVG
 *
 * Structure:
 * - body: Main cat face/head silhouette
 * - ears: Left and right ear triangles
 * - left-eye, right-eye: Eye sockets with nested pupils
 *
 * Eyes are structured for future animation (T-220):
 * - eye-socket: Fixed position circle
 * - eye-pupil: Animatable inner circle that will track cursor
 */
export default function CatLogo({ className = "", size = 200 }: CatLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="BinaryPets cat mascot"
    >
      {/* Ears Group */}
      <g id="ears">
        {/* Left Ear */}
        <path
          id="left-ear"
          d="M35 85 L55 25 L85 70 Z"
          className="fill-electric-cyan"
        />
        <path
          id="left-ear-inner"
          d="M45 75 L55 40 L75 68 Z"
          className="fill-space-blue-300"
        />

        {/* Right Ear */}
        <path
          id="right-ear"
          d="M165 85 L145 25 L115 70 Z"
          className="fill-electric-cyan"
        />
        <path
          id="right-ear-inner"
          d="M155 75 L145 40 L125 68 Z"
          className="fill-space-blue-300"
        />
      </g>

      {/* Body/Head Group */}
      <g id="body">
        {/* Main head shape - rounded rectangle with cat-like proportions */}
        <ellipse
          cx="100"
          cy="115"
          rx="70"
          ry="65"
          className="fill-space-blue-300 stroke-electric-cyan stroke-2"
        />

        {/* Nose */}
        <path
          id="nose"
          d="M100 130 L94 142 L106 142 Z"
          className="fill-coral"
        />

        {/* Mouth curves */}
        <path
          id="mouth-left"
          d="M100 142 Q85 155 75 145"
          className="stroke-electric-cyan/60 stroke-2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          id="mouth-right"
          d="M100 142 Q115 155 125 145"
          className="stroke-electric-cyan/60 stroke-2"
          fill="none"
          strokeLinecap="round"
        />

        {/* Whiskers - left */}
        <line x1="30" y1="125" x2="70" y2="130" className="stroke-electric-cyan/40 stroke-1" />
        <line x1="30" y1="140" x2="70" y2="140" className="stroke-electric-cyan/40 stroke-1" />
        <line x1="30" y1="155" x2="70" y2="150" className="stroke-electric-cyan/40 stroke-1" />

        {/* Whiskers - right */}
        <line x1="170" y1="125" x2="130" y2="130" className="stroke-electric-cyan/40 stroke-1" />
        <line x1="170" y1="140" x2="130" y2="140" className="stroke-electric-cyan/40 stroke-1" />
        <line x1="170" y1="155" x2="130" y2="150" className="stroke-electric-cyan/40 stroke-1" />
      </g>

      {/* Left Eye Group */}
      <g id="left-eye">
        {/* Eye socket/sclera */}
        <ellipse
          id="left-eye-socket"
          cx="70"
          cy="100"
          rx="18"
          ry="20"
          className="fill-white"
        />
        {/* Pupil - will be animated in T-220 */}
        <circle
          id="left-eye-pupil"
          cx="70"
          cy="100"
          r="10"
          className="fill-space-blue"
        />
        {/* Eye highlight */}
        <circle
          id="left-eye-highlight"
          cx="74"
          cy="96"
          r="4"
          className="fill-white opacity-80"
        />
      </g>

      {/* Right Eye Group */}
      <g id="right-eye">
        {/* Eye socket/sclera */}
        <ellipse
          id="right-eye-socket"
          cx="130"
          cy="100"
          rx="18"
          ry="20"
          className="fill-white"
        />
        {/* Pupil - will be animated in T-220 */}
        <circle
          id="right-eye-pupil"
          cx="130"
          cy="100"
          r="10"
          className="fill-space-blue"
        />
        {/* Eye highlight */}
        <circle
          id="right-eye-highlight"
          cx="134"
          cy="96"
          r="4"
          className="fill-white opacity-80"
        />
      </g>

      {/* Digital circuit accent on forehead */}
      <g id="circuit-accent" className="opacity-60">
        <circle cx="100" cy="75" r="3" className="fill-electric-cyan" />
        <line x1="100" y1="78" x2="100" y2="85" className="stroke-electric-cyan stroke-1" />
        <line x1="85" y1="75" x2="97" y2="75" className="stroke-electric-cyan stroke-1" />
        <line x1="103" y1="75" x2="115" y2="75" className="stroke-electric-cyan stroke-1" />
        <circle cx="85" cy="75" r="2" className="fill-electric-cyan" />
        <circle cx="115" cy="75" r="2" className="fill-electric-cyan" />
      </g>
    </svg>
  );
}
