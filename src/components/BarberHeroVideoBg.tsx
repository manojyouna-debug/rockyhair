import { useEffect, useRef } from 'react';

interface ToolInstance {
  type: 'scissors' | 'brush' | 'comb' | 'razor' | 'clipper';
  baseX: number; // normalized 0..1
  baseY: number; // normalized 0..1
  scale: number;
  baseAngle: number;
  spinSpeed: number; // full revolutions or radians per cycle
  orbitX: number;
  orbitY: number;
  phase: number;
  alpha: number;
  accent: string;
}

const TOOLS: ToolInstance[] = [
  {
    type: 'scissors',
    baseX: 0.16,
    baseY: 0.24,
    scale: 1.25,
    baseAngle: -0.35,
    spinSpeed: 1,
    orbitX: 48,
    orbitY: 28,
    phase: 0.0,
    alpha: 0.34,
    accent: '#00E5FF',
  },
  {
    type: 'brush',
    baseX: 0.84,
    baseY: 0.2,
    scale: 1.15,
    baseAngle: 0.5,
    spinSpeed: -1,
    orbitX: 42,
    orbitY: 32,
    phase: 1.4,
    alpha: 0.28,
    accent: '#00B7FF',
  },
  {
    type: 'comb',
    baseX: 0.48,
    baseY: 0.16,
    scale: 1.1,
    baseAngle: 0.2,
    spinSpeed: 1,
    orbitX: 58,
    orbitY: 20,
    phase: 2.3,
    alpha: 0.24,
    accent: '#1677FF',
  },
  {
    type: 'razor',
    baseX: 0.28,
    baseY: 0.78,
    scale: 1.18,
    baseAngle: -0.6,
    spinSpeed: -1,
    orbitX: 52,
    orbitY: 24,
    phase: 3.1,
    alpha: 0.3,
    accent: '#00B7FF',
  },
  {
    type: 'clipper',
    baseX: 0.74,
    baseY: 0.78,
    scale: 1.2,
    baseAngle: 0.35,
    spinSpeed: 1,
    orbitX: 40,
    orbitY: 26,
    phase: 4.2,
    alpha: 0.28,
    accent: '#00E5FF',
  },
  {
    type: 'scissors',
    baseX: 0.56,
    baseY: 0.54,
    scale: 0.95,
    baseAngle: 0.8,
    spinSpeed: -1,
    orbitX: 46,
    orbitY: 30,
    phase: 5.0,
    alpha: 0.22,
    accent: '#00B7FF',
  },
  {
    type: 'brush',
    baseX: 0.1,
    baseY: 0.62,
    scale: 0.9,
    baseAngle: -0.4,
    spinSpeed: 1,
    orbitX: 36,
    orbitY: 24,
    phase: 0.9,
    alpha: 0.22,
    accent: '#1677FF',
  },
  {
    type: 'comb',
    baseX: 0.9,
    baseY: 0.56,
    scale: 0.98,
    baseAngle: -0.8,
    spinSpeed: -1,
    orbitX: 38,
    orbitY: 26,
    phase: 3.7,
    alpha: 0.24,
    accent: '#00E5FF',
  },
];

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  x: ((i * 73) % 100) / 100,
  y: ((i * 41) % 100) / 100,
  radius: 1 + (i % 3) * 0.75,
  speed: 0.6 + (i % 5) * 0.22,
  phase: i * 0.7,
}));

function drawScissors(ctx: CanvasRenderingContext2D, snipAmount: number, accent: string) {
  const angleOpen = 0.14 + snipAmount * 0.32;

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Upper blade + handle
  ctx.save();
  ctx.rotate(-angleOpen);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-6, -3);
  ctx.lineTo(44, -1.5);
  ctx.lineTo(48, 0);
  ctx.lineTo(-6, 1.5);
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 183, 255, 0.14)';
  ctx.fill();
  ctx.stroke();

  // Shank to top ring
  ctx.beginPath();
  ctx.moveTo(-6, -1);
  ctx.lineTo(-26, -10);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-34, -12, 9, 6.5, -0.25, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Lower blade + handle
  ctx.save();
  ctx.rotate(angleOpen);
  ctx.strokeStyle = '#B9C7D9';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-6, 3);
  ctx.lineTo(44, 1.5);
  ctx.lineTo(48, 0);
  ctx.lineTo(-6, -1.5);
  ctx.closePath();
  ctx.fillStyle = 'rgba(22, 119, 255, 0.16)';
  ctx.fill();
  ctx.stroke();

  // Shank to bottom ring
  ctx.beginPath();
  ctx.moveTo(-6, 1);
  ctx.lineTo(-26, 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-34, 12, 9, 6.5, 0.25, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Center pivot screw
  ctx.beginPath();
  ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();
}

function drawBrush(ctx: CanvasRenderingContext2D, accent: string) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Handle base
  ctx.beginPath();
  ctx.moveTo(-14, 34);
  ctx.quadraticCurveTo(-18, 18, -11, 6);
  ctx.lineTo(11, 6);
  ctx.quadraticCurveTo(18, 18, 14, 34);
  ctx.closePath();
  ctx.fillStyle = 'rgba(16, 38, 74, 0.65)';
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Metallic ferrule collar
  ctx.beginPath();
  ctx.roundRect(-13, -3, 26, 9, 3);
  ctx.fillStyle = 'rgba(0, 229, 255, 0.22)';
  ctx.fill();
  ctx.strokeStyle = '#B9C7D9';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Fanned bristles
  ctx.beginPath();
  ctx.moveTo(-13, -3);
  ctx.quadraticCurveTo(-24, -22, -16, -34);
  ctx.quadraticCurveTo(0, -40, 16, -34);
  ctx.quadraticCurveTo(24, -22, 13, -3);
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 183, 255, 0.14)';
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Bristle texture lines
  ctx.strokeStyle = 'rgba(185, 199, 217, 0.55)';
  ctx.lineWidth = 1;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 3.2, -4);
    ctx.lineTo(i * 5.2, -33);
    ctx.stroke();
  }
}

function drawComb(ctx: CanvasRenderingContext2D, accent: string) {
  ctx.lineCap = 'round';

  // Spine
  ctx.beginPath();
  ctx.roundRect(-42, -9, 84, 7, 3);
  ctx.fillStyle = 'rgba(22, 119, 255, 0.25)';
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.9;
  ctx.stroke();

  // Graduated comb teeth
  ctx.strokeStyle = '#B9C7D9';
  ctx.lineWidth = 1.5;
  for (let x = -38; x <= 38; x += 4.5) {
    const progress = (x + 38) / 76;
    const toothLen = 15 + Math.sin(progress * Math.PI * 0.5) * 4;
    ctx.beginPath();
    ctx.moveTo(x, -2);
    ctx.lineTo(x, toothLen);
    ctx.stroke();
  }
}

function drawStraightRazor(ctx: CanvasRenderingContext2D, foldProgress: number, accent: string) {
  const openAngle = 0.45 + foldProgress * 0.4;

  // Handle scales
  ctx.save();
  ctx.rotate(-0.35);
  ctx.beginPath();
  ctx.roundRect(-40, -5, 44, 10, 5);
  ctx.fillStyle = 'rgba(16, 38, 74, 0.7)';
  ctx.fill();
  ctx.strokeStyle = '#B9C7D9';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.restore();

  // Blade
  ctx.save();
  ctx.rotate(openAngle);
  ctx.beginPath();
  ctx.moveTo(0, -3);
  ctx.lineTo(44, -5);
  ctx.quadraticCurveTo(48, 0, 44, 6);
  ctx.lineTo(2, 4);
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 229, 255, 0.2)';
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Pivot pin
  ctx.beginPath();
  ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
  ctx.fillStyle = accent;
  ctx.fill();
}

function drawClipper(ctx: CanvasRenderingContext2D, accent: string) {
  // Clipper body
  ctx.beginPath();
  ctx.moveTo(-14, 34);
  ctx.quadraticCurveTo(-18, 4, -15, -18);
  ctx.lineTo(15, -18);
  ctx.quadraticCurveTo(18, 4, 14, 34);
  ctx.quadraticCurveTo(0, 39, -14, 34);
  ctx.closePath();
  ctx.fillStyle = 'rgba(16, 38, 74, 0.7)';
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Blade head
  ctx.beginPath();
  ctx.roundRect(-16, -27, 32, 9, 2);
  ctx.fillStyle = 'rgba(0, 229, 255, 0.22)';
  ctx.fill();
  ctx.strokeStyle = '#B9C7D9';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Clipper teeth
  ctx.strokeStyle = '#B9C7D9';
  ctx.lineWidth = 1.3;
  for (let x = -13; x <= 13; x += 3.2) {
    ctx.beginPath();
    ctx.moveTo(x, -27);
    ctx.lineTo(x, -33);
    ctx.stroke();
  }

  // Glowing power indicator line
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(0, 16);
  ctx.stroke();
}

export function BarberHeroVideoBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const CYCLE_MS = 8000;
    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const renderFrame = (timeMs: number) => {
      if (width === 0 || height === 0) return;

      // Normalized 0..1 loop over short 8-second cycle
      const t = (timeMs % CYCLE_MS) / CYCLE_MS;
      const tau = Math.PI * 2;
      const loopAngle = t * tau;

      ctx.clearRect(0, 0, width, height);

      // Sweeping studio light arcs (short-duration cinema feel)
      const grad1 = ctx.createRadialGradient(
        width * (0.28 + Math.sin(loopAngle) * 0.08),
        height * (0.35 + Math.cos(loopAngle) * 0.06),
        20,
        width * 0.35,
        height * 0.45,
        Math.max(width, height) * 0.55
      );
      grad1.addColorStop(0, 'rgba(22, 119, 255, 0.18)');
      grad1.addColorStop(0.55, 'rgba(0, 183, 255, 0.06)');
      grad1.addColorStop(1, 'rgba(5, 11, 26, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // Sweeping diagonal kinetic neon light streaks
      ctx.save();
      ctx.globalAlpha = 0.14;
      ctx.strokeStyle = '#00B7FF';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 3; i++) {
        const yOffset = ((t + i * 0.33) % 1) * (height + 240) - 120;
        ctx.beginPath();
        ctx.moveTo(-80, yOffset + 90);
        ctx.quadraticCurveTo(width * 0.5, yOffset - 40, width + 80, yOffset + 30);
        ctx.stroke();
      }
      ctx.restore();

      // Subtle floating light motes
      for (const p of PARTICLES) {
        const px = ((p.x + t * 0.12 * p.speed) % 1) * width;
        const py = ((p.y - t * 0.18 * p.speed + 1) % 1) * height;
        const pulse = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(loopAngle * 2 + p.phase));
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, tau);
        ctx.fillStyle = `rgba(0, 229, 255, ${pulse.toFixed(2)})`;
        ctx.fill();
      }

      // Draw moving & rotating barber tools
      const snipWave = 0.5 + 0.5 * Math.sin(loopAngle * 4); // 4 smooth snips per 8s loop
      const razorWave = 0.5 + 0.5 * Math.sin(loopAngle * 2);

      for (const tool of TOOLS) {
        const x = tool.baseX * width + Math.sin(loopAngle + tool.phase) * tool.orbitX;
        const y = tool.baseY * height + Math.cos(loopAngle + tool.phase) * tool.orbitY;
        const rotation = tool.baseAngle + tool.spinSpeed * loopAngle;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.scale(tool.scale, tool.scale);
        ctx.globalAlpha = tool.alpha;
        ctx.shadowColor = tool.accent;
        ctx.shadowBlur = 14;

        switch (tool.type) {
          case 'scissors':
            drawScissors(ctx, snipWave, tool.accent);
            break;
          case 'brush':
            drawBrush(ctx, tool.accent);
            break;
          case 'comb':
            drawComb(ctx, tool.accent);
            break;
          case 'razor':
            drawStraightRazor(ctx, razorWave, tool.accent);
            break;
          case 'clipper':
            drawClipper(ctx, tool.accent);
            break;
        }
        ctx.restore();
      }
    };

    if (prefersReducedMotion) {
      renderFrame(1200);
    } else {
      const start = performance.now();
      const loop = (now: number) => {
        renderFrame(now - start);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="h-full w-full block" />
      {/* Contrast Scrim preserving >7:1 text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050B1A]/55 via-[#050B1A]/35 to-[#050B1A]/85" />
    </div>
  );
}
