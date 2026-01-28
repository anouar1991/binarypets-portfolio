"use client";

import { useEffect, useState } from "react";
import CatLogoAnimated from "./CatLogoAnimated";

interface ResponsiveCatLogoProps {
  className?: string;
}

/**
 * Responsive wrapper for the CatLogoAnimated component.
 * Adjusts the cat mascot size based on viewport width:
 * - Mobile (< 640px): 140px
 * - Tablet/Desktop: 200px
 */
export default function ResponsiveCatLogo({ className = "" }: ResponsiveCatLogoProps) {
  const [size, setSize] = useState(200);

  useEffect(() => {
    const updateSize = () => {
      // Mobile breakpoint at 640px (Tailwind's 'sm')
      setSize(window.innerWidth < 640 ? 140 : 200);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return <CatLogoAnimated size={size} className={className} />;
}
