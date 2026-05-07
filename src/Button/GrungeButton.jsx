import { useId, useState } from "react";

const GrungeButton = ({ color, children, icon }) => {
  const id = useId();
  const [isHovered, setIsHovered] = useState(false);

  const isRed = color === "red";

  const borderColor = isRed ? "#cc2a1a" : "#3aaa1a";
  const glowColor = isRed ? "#ff6655" : "#88ff55";

  const filterId = `${isRed ? "roughRed" : "roughGreen"}-${id}`;

  return (
    <button
      className="relative inline-flex items-center justify-center gap-3 
      px-3 py-2 bg-transparent text-white 
      font-feast uppercase tracking-widest text-lg
      transition-all duration-300 active:scale-95 cursor-pointer
      hover:scale-110 group"
      style={{
        filter: isHovered ? `drop-shadow(0 0 15px ${isRed ? 'rgba(255, 102, 85, 0.8)' : 'rgba(136, 255, 85, 0.8)'})` : 'drop-shadow(0 0 0px rgba(255, 0, 0, 0))',
        transition: 'filter 0.3s ease, transform 0.3s ease'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* SVG Border */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none overflow-visible transition-all duration-300 group-hover:brightness-150"
        viewBox="0 0 260 64"
        preserveAspectRatio="none"
      >
        <defs>
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" />
            <feDisplacementMap in="SourceGraphic" scale="3.2" />
          </filter>
        </defs>

        <rect
          x="3"
          y="3"
          width="254"
          height="58"
          rx="2"
          fill="none"
          stroke={borderColor}
          strokeWidth={isHovered ? "4.5" : "3.5"}
          filter={`url(#${filterId})`}
          style={{ transition: 'stroke-width 0.3s ease' }}
        />

        <rect
          x="3"
          y="3"
          width="254"
          height="58"
          rx="2"
          fill="none"
          stroke={glowColor}
          strokeWidth="0.4"
          filter={`url(#${filterId})`}
          opacity={isHovered ? "1" : "0.5"}
          style={{ transition: 'opacity 0.3s ease' }}
        />
      </svg>

      {/* Icon */}
      {icon && <span className="w-9 h-9 z-10">{icon}</span>}

      {/* Text */}
      <span className="z-10 whitespace-nowrap">{children}</span>
    </button>
  );
};

export default GrungeButton;