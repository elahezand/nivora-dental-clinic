"use client";

import { useEffect, useRef } from "react";
import styles from "./snow-cap.module.css";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function readRadius(host: HTMLElement) {
  const value = getComputedStyle(host).borderTopLeftRadius;
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 18;
}

export function SnowCap({
  seed = 1,
  lift = 12,
  variant = "card",
}: {
  seed?: number;
  lift?: number;
  variant?: "card" | "shell";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const draw = () => {
      const width = host.clientWidth;
      if (width < 8) return;
      const shell = variant === "shell";
      const height = shell ? 13 : lift + 9;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const hostRadius = readRadius(host);
      const radius = Math.min(hostRadius, width / 2, height + 8);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.style.top = shell ? "0px" : `${-lift}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);

      const rand = mulberry32(seed * 97 + Math.round(width));
      const base = shell ? height - 0.5 : lift + 1;
      const inset = Math.max(shell ? 10 : 6, radius * (shell ? 0.58 : 0.42));
      const steps = Math.max(shell ? 11 : 7, Math.round(width / (shell ? 22 : 26)));
      const ridge = Array.from({ length: steps + 1 }, (_, i) => {
        const x = inset + ((width - inset * 2) * i) / steps;
        const wave = Math.sin(i * 1.05 + seed) * (shell ? 0.9 : 1.4);
        const drift = shell ? 2 + rand() * 3.2 : 3.2 + rand() * 5.4;
        return [x, base - (drift + wave)] as const;
      });

      context.save();
      if (shell) {
        context.beginPath();
        context.moveTo(0, height);
        context.lineTo(0, radius);
        context.quadraticCurveTo(0, 0, radius, 0);
        context.lineTo(width - radius, 0);
        context.quadraticCurveTo(width, 0, width, radius);
        context.lineTo(width, height);
        context.closePath();
        context.clip();
      } else {
        context.beginPath();
        context.moveTo(0, height);
        context.lineTo(0, base + 2);
        context.quadraticCurveTo(0, base - 1, radius * 0.55, base - 1);
        context.lineTo(width - radius * 0.55, base - 1);
        context.quadraticCurveTo(width, base - 1, width, base + 2);
        context.lineTo(width, height);
        context.closePath();
        context.clip();
      }

      context.beginPath();
      context.moveTo(inset * 0.3, base + (shell ? 2 : 4));
      context.lineTo(ridge[0][0], ridge[0][1]);
      for (let i = 1; i < ridge.length; i++) {
        const [x, y] = ridge[i];
        const [px, py] = ridge[i - 1];
        context.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
      }
      context.lineTo(width - inset * 0.3, base + (shell ? 2 : 4));
      context.closePath();

      const fill = context.createLinearGradient(0, 0, 0, height);
      fill.addColorStop(0, "#ffffff");
      fill.addColorStop(0.6, shell ? "#f4f8fb" : "#f3f7fa");
      fill.addColorStop(1, shell ? "rgba(13, 39, 73, 0)" : "#d5e0e8");
      context.fillStyle = fill;
      if (!shell) {
        context.shadowColor = "rgba(14, 41, 75, 0.16)";
        context.shadowBlur = 3.5;
        context.shadowOffsetY = 1;
      }
      context.fill();
      context.shadowColor = "transparent";

      const clumps = Math.max(shell ? 3 : 2, Math.round(width / (shell ? 95 : 110)));
      for (let i = 0; i < clumps; i++) {
        const x = inset + rand() * (width - inset * 2);
        const y = base - 1 - rand() * (shell ? 2.6 : 3.8);
        context.beginPath();
        context.ellipse(
          x,
          y,
          (shell ? 4 : 7) + rand() * (shell ? 7 : 12),
          (shell ? 1.4 : 2.4) + rand() * (shell ? 1.4 : 2.2),
          rand() * Math.PI,
          0,
          Math.PI * 2,
        );
        context.fillStyle = `rgba(255,255,255,${0.5 + rand() * (shell ? 0.28 : 0.35)})`;
        context.fill();
      }

      context.restore();
    };

    const observer = new ResizeObserver(draw);
    observer.observe(host);
    draw();
    return () => observer.disconnect();
  }, [lift, seed, variant]);

  return <canvas ref={canvasRef} className={styles.cap} aria-hidden="true" />;
}