"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

export function StarryBackground({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let stars: Star[] = [];
    const starCount = 150;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createStars = () => {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
          duration: Math.random() * 3 + 2,
          delay: Math.random() * 5,
        });
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        const twinkle = Math.sin((time / 1000 + star.delay) * (2 * Math.PI / star.duration));
        const opacity = star.opacity * (0.5 + twinkle * 0.5);

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 168, 83, ${opacity})`;
        ctx.fill();

        if (twinkle > 0.7) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 168, 83, ${opacity * 0.2})`;
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    createStars();
    animationId = requestAnimationFrame(draw);

    window.addEventListener("resize", () => {
      resize();
      createStars();
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={cn("fixed inset-0 z-0 pointer-events-none", className)}
      style={{ opacity: 0.6 }}
    />
  );
}

export function FloatingOrbs({ className }: { className?: string }) {
  return (
    <div className={cn("fixed inset-0 z-0 pointer-events-none overflow-hidden", className)}>
      <div
        className="absolute w-96 h-96 rounded-full opacity-10 animate-float-slow"
        style={{
          background: "radial-gradient(circle, rgba(212, 168, 83, 0.4) 0%, transparent 70%)",
          top: "10%",
          left: "5%",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute w-64 h-64 rounded-full opacity-10 animate-float-medium"
        style={{
          background: "radial-gradient(circle, rgba(139, 115, 85, 0.4) 0%, transparent 70%)",
          bottom: "20%",
          right: "10%",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute w-48 h-48 rounded-full opacity-5 animate-float-fast"
        style={{
          background: "radial-gradient(circle, rgba(212, 168, 83, 0.6) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          filter: "blur(30px)",
        }}
      />
    </div>
  );
}
