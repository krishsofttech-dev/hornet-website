import { useEffect, useRef } from 'react';
import './VideoSection.css';

export default function VideoSection({
  id,
  sectionNumber,
  label,
  title,
  titleAccent,
  description,
  videoFile,
  videoFallbackColor,
  features,
  reverse = false,
  children,
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120);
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
    <section id={id} className={`video-section ${reverse ? 'reverse' : ''}`} ref={sectionRef}>
      <div className="vs-inner container">
        {/* Text side */}
        <div className="vs-text">
          <div className="reveal">
            <span className="section-number">{sectionNumber}</span>
            <span className="vs-label label">{label}</span>
          </div>

          <h2 className="vs-title reveal">
            {title}
            {titleAccent && (
              <>
                <br />
                <span className="vs-title-accent">{titleAccent}</span>
              </>
            )}
          </h2>

          <div className="red-line reveal" />

          <p className="vs-description reveal">{description}</p>

          {features && (
            <ul className="vs-features">
              {features.map((f, i) => (
                <li key={i} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <span className="feature-dot" />
                  <div>
                    <strong>{f.title}</strong>
                    <p>{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {children}
        </div>

        {/* Video / Visual side */}
        <div className="vs-visual">
          <div className="vs-video-frame reveal-right">
            <div className="vs-video-border" />
            {videoFile ? (
              <video
                className="vs-video"
                autoPlay
                muted
                loop
                playsInline
                poster=""
              >
                <source src={`/assets/videos/${videoFile}`} type="video/mp4" />
              </video>
            ) : (
              <div
                className="vs-video-placeholder"
                style={{ background: videoFallbackColor || 'var(--surface)' }}
              >
                <div className="placeholder-inner">
                  <div className="placeholder-icon">▶</div>
                  <span className="placeholder-text">{videoFile || 'Animation'}</span>
                  <p className="placeholder-note">Place your video in<br />/public/assets/videos/</p>
                </div>
              </div>
            )}
            <div className="vs-video-label">
              <span>{label} · {sectionNumber}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="vs-deco-line" />
    </section>
  );
}
