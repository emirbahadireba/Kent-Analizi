import { useEffect, useRef } from 'react';
import { useSimStore } from '../store/simulationStore';

interface Drop {
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
  width: number;
}

export default function RainOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropsRef = useRef<Drop[]>([]);
  const rafRef = useRef<number>(0);
  const { isSimulating, phase } = useSimStore();

  const rainActive = isSimulating && phase !== 'idle';
  const intensityRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Init drops
    dropsRef.current = Array.from({ length: 200 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      speed: 6 + Math.random() * 10,
      length: 12 + Math.random() * 20,
      opacity: 0.15 + Math.random() * 0.35,
      width: 0.5 + Math.random() * 0.8,
    }));

    function draw() {
      rafRef.current = requestAnimationFrame(draw);
      if (!canvas || !ctx) return;

      // Ease intensity
      const target = rainActive ? 1 : 0;
      intensityRef.current += (target - intensityRef.current) * 0.03;

      if (intensityRef.current < 0.01) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      dropsRef.current.forEach(drop => {
        const alpha = drop.opacity * intensityRef.current;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - drop.length * 0.2, drop.y + drop.length);
        ctx.strokeStyle = `rgba(180,220,255,${alpha})`;
        ctx.lineWidth = drop.width;
        ctx.stroke();

        drop.y += drop.speed * intensityRef.current;
        drop.x -= drop.speed * 0.15 * intensityRef.current;

        if (drop.y > canvas.height + drop.length) {
          drop.y = -drop.length;
          drop.x = Math.random() * canvas.width;
        }
      });

      // Subtle blue fog overlay
      if (intensityRef.current > 0.3) {
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, `rgba(0,84,180,${0.04 * intensityRef.current})`);
        grad.addColorStop(1, `rgba(0,20,60,${0.08 * intensityRef.current})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Update rainActive in closure via ref trick
  useEffect(() => {}, [rainActive, phase]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 100,
      }}
    />
  );
}