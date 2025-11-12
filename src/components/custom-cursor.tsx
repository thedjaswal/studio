"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseover", handleMouseOver, true);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseover", handleMouseOver, true);
    };
  }, []);

  return (
    <>
      <div
        className={cn(
          "pointer-events-none fixed z-50 rounded-full transition-transform duration-200",
          isHovering
            ? "bg-primary/20 scale-150"
            : "bg-primary scale-100"
        )}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isHovering ? "40px" : "10px",
          height: isHovering ? "40px" : "10px",
          transform: `translate(-50%, -50%) scale(${isHovering ? 2.5 : 1})`,
        }}
      />
    </>
  );
}
