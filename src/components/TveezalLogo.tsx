import React from "react";
import { TVEEZAL_LOGO_URL } from "../data/tveezalData";

interface TveezalLogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<TveezalLogoProps["size"]>, string> = {
  sm: "w-9 h-9",
  md: "w-12 h-12",
  lg: "w-14 h-14",
  xl: "w-20 h-20",
  hero: "w-24 h-24 sm:w-28 sm:h-28",
};

/**
 * Renders the attached Tveezal golden emblem tightly cropped to its exact
 * circular perimeter so 100% of the outer white rectangular margin in the
 * source JPEG is removed and only the large golden logo is visible.
 */
export const TveezalLogo: React.FC<TveezalLogoProps> = ({
  size = "md",
  className = "",
}) => {
  return (
    <div
      className={`relative rounded-full overflow-hidden shrink-0 select-none ${SIZE_CLASSES[size]} ${className}`}
      style={{
        boxShadow: "0 2px 10px rgba(184, 134, 45, 0.18)",
      }}
    >
      <img
        src={TVEEZAL_LOGO_URL}
        alt="Tveezal Official Brand Logo"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover scale-[1.58] transform-gpu"
      />
    </div>
  );
};
