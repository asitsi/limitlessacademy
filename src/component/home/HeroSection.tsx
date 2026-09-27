export default function HeroSection() {
  return (
    <section className="la-hero" id="top">
      <div className="la-wrap">
        <div className="la-hero-grid">
          <div>
            <span className="la-kicker"><span className="la-dot" /> ICC-certified coaching - Pune</span>
            <h1>Play <span>limitless</span> cricket.</h1>
            <p className="la-lead">Coaching that turns weekend players into match-winners - across 9+ grounds in Pune.</p>
            <div className="la-hero-cta">
              <a href="#book" className="la-btn">Book a free trial class</a>
              <a href="#coaches" className="la-btn la-ghost">Meet the coaches</a>
            </div>
            <div className="la-trust">
              <div><b>9+</b><span>Branches across Pune</span></div>
              <div><b>500+</b><span>Players in training</span></div>
              <div><b>ICC</b><span>Certified head coaches</span></div>
            </div>
          </div>
          <div className="la-ball-stage" aria-hidden="true">
            <div className="la-blob" />
            <svg className="la-ball" viewBox="0 0 200 200">
              <defs>
                <radialGradient id="laBallGradient" cx="38%" cy="34%" r="75%">
                  <stop offset="0%" stopColor="#ff6a58" />
                  <stop offset="46%" stopColor="#E23B2E" />
                  <stop offset="100%" stopColor="#8f1c12" />
                </radialGradient>
              </defs>
              <circle cx="100" cy="100" r="86" fill="url(#laBallGradient)" />
              <ellipse cx="100" cy="100" rx="86" ry="86" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="1" />
              <path className="la-stitch" d="M100 15 C 60 55, 60 145, 100 185" fill="none" />
              <path className="la-stitch" d="M100 15 C 140 55, 140 145, 100 185" fill="none" />
              <ellipse cx="72" cy="66" rx="26" ry="16" fill="rgba(255,255,255,.22)" transform="rotate(-30 72 66)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
