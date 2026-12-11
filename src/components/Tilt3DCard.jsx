import React, { useRef, useState } from "react";
import { Box } from "@mui/material";

/**
 * Interactive 3D Perspective Tilt Wrapper.
 * Tracks mouse movement to apply real 3D rotation (rotateX, rotateY),
 * a dynamic specular spotlight glare, and preserves 3D depth for child elements
 * that use transform: translateZ(...).
 */
export default function Tilt3DCard({
  children,
  maxTilt = 10,
  scale = 1.02,
  glareOpacity = 0.18,
  sx = {},
  ...rest
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
  });
  const [glare, setGlare] = useState({
    opacity: 0,
    x: 50,
    y: 50,
  });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - relY) * maxTilt * 2;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
      transition: "transform 0.08s ease-out",
    });

    setGlare({
      opacity: glareOpacity,
      x: relX * 100,
      y: relY * 100,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
    });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <Box
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      sx={{
        position: "relative",
        transformStyle: "preserve-3d",
        willChange: "transform",
        ...sx,
      }}
      style={style}
      {...rest}
    >
      {children}
      <Box
        aria-hidden="true"
        sx={{
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
          borderRadius: "inherit",
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.65), rgba(56,189,248,0.18) 38%, transparent 70%)`,
          opacity: glare.opacity,
          transition: "opacity 0.3s ease",
          mixBlendMode: "overlay",
          zIndex: 3,
        }}
      />
    </Box>
  );
}
