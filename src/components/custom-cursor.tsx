"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  
  const trailingPosition = useRef({ x: -100, y: -100 });
  const animationFrameRef = useRef<number>(0);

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
    
    const animateCursor = () => {
      trailingPosition.current.x += (position.x - trailingPosition.current.x) * 0.1;
      trailingPosition.current.y += (position.y - trailingPosition.current.y) * 0.1;
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${trailingPosition.current.x}px, ${trailingPosition.current.y}px, 0)`;
      }
      
      animationFrameRef.current = requestAnimationFrame(animateCursor);
    };
    
    animationFrameRef.current = requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseover", handleMouseOver, true);
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [position]);

  return (
    <>
      <div
        ref={cursorRef}
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-50 rounded-full -translate-x-1/2 -translate-y-1/2",
          "transition-[width,height,background-color] duration-300 ease-in-out",
          isHovering
            ? "bg-primary/20"
            : "bg-primary"
        )}
        style={{
          width: isHovering ? "40px" : "10px",
          height: isHovering ? "40px" : "10px",
        }}
      />
    </>
  );
}
