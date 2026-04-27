import { useState, useEffect, useRef } from 'react';
import './GallerySection.css';

const colors = [
  {
    name: 'Matte Gunpowder Black',
    code: '#1a1a1a',
    accent: '#cc0000',
    file: 'hornet_black.png',
    tag: 'Signature',
  },
  {
    name: 'Pearl Igneous Black',
    code: '#0d1117',
    accent: '#444',
    file: 'hornet_dark.png',
    tag: 'Stealth',
  },
  {
    name: 'Rebellion Red',
    code: '#8b0000',
    accent: '#ff3333',
    file: 'hornet_red.png',
    tag: 'Iconic',
  },
  {
    name: 'Milky White',
    code: '#c8c0b0',
    accent: '#cc0000',
    file: 'hornet_white.png',
    tag: 'Premium',
  },
];

export default function GallerySection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fading, setFading] = useState(false);
  const sectionRef = useRef(null);
  const timerRef = useRef(null);

  // Auto-cycle every 3s unless user has manually selected
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setActive(prev => (prev + 1) % colors.length);
        setFading(false);
      }, 350);
    }, 3000);
    return () => clearInterval(timerRef.current);
  }, [paused]);

  const handleSelect = (i) => {
    clearInterval(timerRef.current);
    setFading(true);
    setTimeout(() => {
      setActive(i);
      setFading(false);
    }, 350);
    setPaused(true);
    // Resume auto-cycle after 8s of inactivity
    setTimeout(() => setPaused(false), 8000);
  };

  // Intersection observer for reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" className="gallery-section" ref={sectionRef}>
      <div
        className="gallery-bg"
        style={{ background: `radial-gradient(ellipse at 60% 50%, ${colors[active].code}40, transparent 70%)` }}
      />

      <div className="container">
        <div className="gallery-header reveal">
          <span className="section-number">08/08</span>
          <span className="label" style={{ marginLeft: 16 }}>Color Variants</span>
        </div>

        <h2 className="gallery-title reveal">
          YOUR RIDE,<br />
          <span className="gallery-title-accent">YOUR STYLE</span>
        </h2>

        <div className="gallery-layout">

          {/* Main image display */}
          <div className="gallery-main reveal-right">
            <div className="gallery-frame">
              <div className="gallery-frame-border" />

              {/* Main image */}
              <div className="gallery-image-wrapper">
                <img
                  key={active}
                  src={`/assets/images/${colors[active].file}`}
                  alt={colors[active].name}
                  className={`gallery-bike-img ${fading ? 'fade-out' : 'fade-in'}`}
                />

                {/* Overlay info */}
                <div className="gallery-overlay-info">
                  <span className="gallery-tag" style={{ color: colors[active].accent }}>
                    {colors[active].tag}
                  </span>
                  <span className="gallery-color-name">{colors[active].name}</span>
                </div>

                {/* Auto-play indicator */}
                <div className="gallery-auto-indicator">
                  {!paused && <span className="auto-dot" style={{ background: colors[active].accent }} />}
                  <span className="auto-label">{paused ? 'Manual' : 'Auto'}</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="gallery-progress-bar">
                {colors.map((_, i) => (
                  <div
                    key={i}
                    className={`progress-seg ${i === active ? 'active' : ''} ${i < active ? 'done' : ''}`}
                    style={{ '--accent': colors[active].accent }}
                  />
                ))}
              </div>
            </div>

            {/* Horizontal thumbnail strip */}
            <div className="gallery-thumbs">
              {colors.map((c, i) => (
                <button
                  key={i}
                  className={`thumb-item ${i === active ? 'active' : ''}`}
                  onClick={() => handleSelect(i)}
                  style={{ '--accent': c.accent }}
                >
                  <div className="thumb-img-wrap">
                    <img
                      src={`/assets/images/${c.file}`}
                      alt={c.name}
                      className="thumb-img"
                    />
                    <div
                      className="thumb-overlay"
                      style={{ background: i === active ? `${c.accent}22` : 'transparent' }}
                    />
                  </div>
                  <span className="thumb-label">{c.tag}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="gallery-sidebar reveal">
            <p className="gallery-sidebar-label label">Select Variant</p>

            <div className="color-list">
              {colors.map((c, i) => (
                <button
                  key={i}
                  className={`color-option ${i === active ? 'active' : ''}`}
                  onClick={() => handleSelect(i)}
                >
                  <span className="color-swatch" style={{ background: c.accent }} />
                  <div className="color-info">
                    <span className="color-name">{c.name}</span>
                    <span className="color-tag-sm">{c.tag}</span>
                  </div>
                  <span className="color-arrow">→</span>
                </button>
              ))}
            </div>

            <div className="gallery-cta-block">
              <a href="#" className="btn-primary">
                <span>Book a Test Ride</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L15 8L8 15M15 8H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}