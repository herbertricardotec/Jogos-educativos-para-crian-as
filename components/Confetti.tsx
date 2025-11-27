import React, { useEffect, useRef } from 'react';

const Confetti: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; r: number; d: number; color: string; tilt: number; tiltAngle: number; tiltAngleIncr: number }[] = [];
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500'];
    const maxParticles = 150;

    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        r: Math.random() * 10 + 5, // Size
        d: Math.random() * maxParticles + 10, // Density
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.floor(Math.random() * 10) - 10,
        tiltAngle: 0,
        tiltAngleIncr: (Math.random() * 0.07) + 0.05
      });
    }

    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.lineWidth = p.r / 2;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + (p.r / 4), p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + (p.r / 4));
        ctx.stroke();
      });

      update();
      animationId = requestAnimationFrame(draw);
    };

    const update = () => {
      let remaining = 0;
      particles.forEach((p, i) => {
        p.tiltAngle += p.tiltAngleIncr;
        p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
        p.tilt = Math.sin(p.tiltAngle) * 15;

        if (p.y <= canvas.height) remaining++;

        // Reset if off screen (optional: for loop, we want just one drop or continuous)
        // Here we make them fall indefinitely for the duration of the component
        if (p.x > canvas.width + 20 || p.x < -20 || p.y > canvas.height) {
           if (i % 5 > 0 || i % 2 === 0) { // Reposition 66% of particles
                p.x = Math.random() * canvas.width;
                p.y = -10;
                p.tilt = Math.floor(Math.random() * 10) - 10;
           }
        }
      });
    };

    draw();

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
    />
  );
};

export default Confetti;