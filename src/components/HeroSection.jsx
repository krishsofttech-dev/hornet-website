import { useEffect, useRef } from 'react';
import './HeroSection.css';

export default function HeroSection() {
  const canvasRef = useRef(null);

  // Particle effect on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.2,
      alpha: Math.random() * 0.4 + 0.1,
    }));

    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(204,0,0,${p.alpha})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const specs = [
    { label: 'Displacement', value: '184.4cc' },
    { label: 'Max Power', value: '17.03 PS' },
    { label: 'Max Torque', value: '16.1 Nm' },
    { label: 'Top Speed', value: '127 km/h' },
  ];

  return (
    <section id="hero" className="hero-section">

      {/* ── HERO VIDEO BACKGROUND ── */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/assets/videos/hero_assembly.mp4" type="video/mp4" />
      </video>

      {/* Dark gradient overlay so text stays readable */}
      <div className="hero-video-overlay" />

      {/* Particles sit on top of video */}
      <canvas ref={canvasRef} className="hero-canvas" />

      {/* Background grid */}
      <div className="hero-grid" />

      {/* Diagonal accent */}
      <div className="hero-diagonal" />

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="label">Honda Motorcycle</span>
          <span className="eyebrow-line" />
        </div>

        <h1 className="hero-title">
          <span className="title-line">POWER</span>
          <span className="title-line title-line--red">RE</span>
          <span className="title-line title-accent">ASSEMBLED</span>
        </h1>

        <div className="hero-subtitle-block">
          <div className="red-line" />
          <p className="hero-subtitle">
            The Honda Hornet. Not just engineered —<br />
            <em>obsessively crafted</em> for those who demand more.
          </p>
        </div>

        <div className="hero-actions">
          <a href="#engine" className="btn-primary">
            <span>Explore the Machine</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L15 8L8 15M15 8H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </a>
          <a href="#gallery" className="btn-outline">View Gallery</a>
        </div>

        {/* Spec strip */}
        <div className="hero-specs">
          {specs.map((s, i) => (
            <div className="spec-item" key={i}>
              <div className="spec-value">{s.value}</div>
              <div className="spec-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Large background text */}
      <div className="hero-bg-text" aria-hidden="true">HORNET</div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <div className="scroll-line" />
        <span className="scroll-label">Scroll</span>
      </div>

      {/* Corner decoration */}
      <div className="corner-tl" />
      <div className="corner-br" />

      {/* Right side vertical text */}
      <div className="hero-vertical-text">
        <span>CB350F · 2024 · HORNET</span>
      </div>
    </section>
  );
}