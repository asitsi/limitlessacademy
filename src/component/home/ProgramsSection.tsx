const programCards = [
  ["Ages 5-9", "Little Blasters", "First bat, first ball, first love for the game. Fundamentals through play."],
  ["Ages 10-13", "Junior Academy", "Proper technique across batting, bowling and fielding, with real net time."],
  ["Ages 14-19", "Youth Elite", "Match temperament and selection prep for league and district-level players."],
  ["Adults & Corporate", "Weekend Pros", "Sharpen up for corporate leagues and box-cricket weekends. No age cap."],
];

export default function ProgramsSection() {
  return (
    <section className="la-pad" id="programs">
      <div className="la-wrap">
        <div className="la-head">
          <div className="la-mark"><i /> Find your level</div>
          <h2>A program for every stage of the game.</h2>
        </div>
        <div className="la-prog-grid">
          {programCards.map(([range, title, copy]) => (
            <div className="la-prog" key={title}>
              <div className="la-age">{range}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
