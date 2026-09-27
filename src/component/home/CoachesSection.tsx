const coaches = [
  {
    initials: "SS",
    name: "Shaan Shaikh",
    role: "Founder & Head Coach",
    copy: "Builds match temperament, not just cover drives. Known for turning nervous under-14s into players who back themselves in the final over.",
    tags: ["Batting", "Match mindset", "Corporate players"],
  },
  {
    initials: "AS",
    name: "Akash Sir",
    role: "Senior Coach - Pace & Fielding",
    copy: "Runs the bowling and fielding programs. Sharp eye for action correction, and the reason our seamers keep their lines under pressure.",
    tags: ["Fast bowling", "Fielding", "Fitness"],
  },
];

export default function CoachesSection() {
  return (
    <section className="la-pad" id="coaches">
      <div className="la-wrap">
        <div className="la-head">
          <div className="la-mark"><i /> The people on the pitch</div>
          <h2>Coaches who've earned the badge.</h2>
          <p>Every head coach is ICC-certified - so the technique your child learns holds up under real match pressure.</p>
        </div>
        <div className="la-coach-grid">
          {coaches.map((coach) => (
            <article className="la-coach" key={coach.name}>
              <div className="la-glow" />
              <div className="la-initials">{coach.initials}</div>
              <div className="la-badge">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l3 5.5 6 1-4.5 4.3 1 6-5.5-3-5.5 3 1-6L3 7.5l6-1L12 1z" /></svg>
                ICC Certified
              </div>
              <div className="la-info">
                <h3>{coach.name}</h3>
                <div className="la-role">{coach.role}</div>
                <p>{coach.copy}</p>
                <div className="la-tags">{coach.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
        <div className="la-one-on-one">
          <div>
            <div className="la-oi">Personal 1-on-1 sessions with Shaan & Akash Sir</div>
            <p>Private coaching for players chasing selection, tournaments, or a specific weakness in their game.</p>
          </div>
          <a href="#book" className="la-btn">Enquire about 1-on-1</a>
        </div>
      </div>
    </section>
  );
}
