"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export function GsapLightfield() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!layerRef.current) return;

    const context = gsap.context(() => {
      gsap.to("[data-lightfield-line]", {
        scaleX: 1.25,
        opacity: 0.78,
        duration: 4.8,
        ease: "sine.inOut",
        stagger: {
          each: 0.22,
          yoyo: true,
          repeat: -1
        }
      });
    }, layerRef);

    return () => context.revert();
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden opacity-70"
    >
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          data-lightfield-line
          className="absolute h-px origin-left bg-gradient-to-r from-transparent via-graphite/18 to-transparent dark:via-pearl/18"
          style={{
            left: `${index * 8 - 10}%`,
            top: `${18 + index * 5}%`,
            width: `${42 + (index % 4) * 14}%`,
            transform: `rotate(${-16 + index * 3}deg)`
          }}
        />
      ))}
    </div>
  );
}
