"use client";

import { useEffect, useRef } from "react";
import styles from "./christmas-snow.module.css";

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  spin: number;
  opacity: number;
};

function makeFlakes(width: number, height: number, count: number): Flake[] {
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 3.5 + Math.random() * 2.1,
    speed: 7 + Math.random() * 9,
    drift: 6 + Math.random() * 10,
    phase: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.45,
    opacity: 0.58 + Math.random() * 0.34,
  }));
}

function isDarkTheme() {
  const theme = document.documentElement.dataset.theme;
  if (theme === "dark") return true;
  if (theme === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function drawSnowflake(
  context: CanvasRenderingContext2D,
  flake: Flake,
  color: string,
) {
  context.save();
  context.translate(flake.x, flake.y);
  context.rotate(flake.phase);
  context.strokeStyle = color;
  context.fillStyle = color;
  context.lineWidth = Math.max(0.75, flake.r * 0.18);
  context.lineCap = "round";
  context.lineJoin = "round";

  for (let arm = 0; arm < 6; arm++) {
    context.rotate(Math.PI / 3);
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(0, -flake.r);
    context.stroke();

    const branch = flake.r * 0.38;
    context.beginPath();
    context.moveTo(0, -flake.r * 0.48);
    context.lineTo(-branch, -flake.r * 0.78);
    context.moveTo(0, -flake.r * 0.48);
    context.lineTo(branch, -flake.r * 0.78);
    context.stroke();
  }

  context.beginPath();
  context.arc(0, 0, Math.max(0.7, flake.r * 0.16), 0, Math.PI * 2);
  context.fill();
  context.restore();
}

export function ChristmasSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();
    let width = 0;
    let height = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = width < 768 ? 28 : 46;
      flakes = makeFlakes(width, height, count);
    };

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      context.clearRect(0, 0, width, height);
      if (!motion.matches && !document.hidden) {
        const dark = isDarkTheme();
        for (const flake of flakes) {
          flake.phase += flake.spin * dt + dt * 0.18;
          flake.y += flake.speed * dt;
          flake.x += Math.sin(flake.phase) * flake.drift * dt;
          if (flake.y - flake.r > height) {
            flake.y = -flake.r;
            flake.x = Math.random() * width;
          }
          if (flake.x < -8) flake.x = width + 8;
          if (flake.x > width + 8) flake.x = -8;
          const color = dark
            ? `rgba(214, 230, 244, ${flake.opacity})`
            : `rgba(148, 184, 214, ${Math.min(0.86, flake.opacity + 0.06)})`;
          drawSnowflake(context, flake, color);
        }
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <div className={styles.layer} aria-hidden="true">
    <canvas ref={canvasRef} className={styles.flakes} />
    <div className={`${styles.groundDrift} ground-snow`}>
      <svg viewBox="0 0 1200 64" preserveAspectRatio="none">
        <path fill="currentColor" d="M0 28c46-10 78 6 122 2 51-5 74-18 124-14 42 3 63 16 108 13 52-4 73-19 124-15 40 3 62 15 106 12 49-4 71-17 120-13 39 3 61 14 104 11 50-4 72-16 121-12 38 3 61 13 105 10 47-4 70-14 116-10 34 3 58 11 90 8v44H0Z" />
        <path className={styles.groundShade} d="M0 40c52-8 86 5 131 2 48-4 72-14 119-11 39 3 61 12 103 10 49-3 70-14 118-11 37 2 59 11 99 9 47-3 68-13 115-10 36 2 58 10 98 8 47-3 69-12 116-9 36 2 59 10 101 8 42-2 66-9 100-7v35H0Z" />
      </svg>
    </div>
  </div>;
}
