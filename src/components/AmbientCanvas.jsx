import React, { useEffect, useRef } from 'react';

const AmbientCanvas = ({ theme }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particles setup
    const particleCount = Math.min(Math.floor(width / 25), 45);
    const particles = [];
    const mouse = { x: width / 2, y: height / 2, radius: 180 };

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
        this.alpha = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 1.5;
          this.y -= (dy / dist) * force * 1.5;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        const color = theme === 'light' 
          ? `rgba(59, 130, 246, ${this.alpha * 0.6})` 
          : `rgba(99, 102, 241, ${this.alpha * 0.7})`;
        ctx.fillStyle = color;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle ambient glow gradients
      const isDark = theme === 'dark';
      
      const glow1 = ctx.createRadialGradient(
        width * 0.2 + Math.sin(Date.now() * 0.0005) * 50,
        height * 0.3 + Math.cos(Date.now() * 0.0005) * 50,
        10,
        width * 0.2,
        height * 0.3,
        width * 0.4
      );
      glow1.addColorStop(0, isDark ? 'rgba(6, 182, 212, 0.12)' : 'rgba(14, 165, 233, 0.08)');
      glow1.addColorStop(1, 'transparent');

      const glow2 = ctx.createRadialGradient(
        width * 0.8 + Math.cos(Date.now() * 0.0006) * 60,
        height * 0.7 + Math.sin(Date.now() * 0.0006) * 60,
        10,
        width * 0.8,
        height * 0.7,
        width * 0.45
      );
      glow2.addColorStop(0, isDark ? 'rgba(139, 92, 246, 0.12)' : 'rgba(99, 102, 241, 0.07)');
      glow2.addColorStop(1, 'transparent');

      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, width, height);

      // Update & draw particles and connecting lines
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const lineAlpha = (1 - dist / 130) * (isDark ? 0.18 : 0.12);
            ctx.strokeStyle = isDark
              ? `rgba(99, 102, 241, ${lineAlpha})`
              : `rgba(59, 130, 246, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};

export default AmbientCanvas;
