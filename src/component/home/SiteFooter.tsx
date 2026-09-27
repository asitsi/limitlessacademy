import { BallLogo } from "./ui";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="la-footer">
      <div className="la-wrap">
        <div className="la-foot-grid">
          <div className="la-foot-brand">
            <a href="#top"><BallLogo full /></a>
            <p>ICC-certified cricket coaching across Pune. Building match-winners, one net at a time.</p>
          </div>
          <div><h4>Academy</h4><a href="#coaches">Coaches</a><a href="#programs">Programs</a><a href="#branches">Branches</a><a href="#voices">Results</a></div>
          <div><h4>Get started</h4><a href="#book">Book a free trial</a><a href="#book">Personal 1-on-1</a><a href="#book">Corporate leagues</a></div>
          <div><h4>Reach us</h4><a href="https://wa.me/919226173423" target="_blank" rel="noopener">+91-9226173423</a><a href="https://www.instagram.com/limitlesscricketacademy2024?utm_source=qr&igsh=MWc0ZW5wcWhicThleg==" target="_blank" rel="noopener">Instagram</a><p>Pune, Maharashtra</p></div>
        </div>
        <div className="la-foot-bottom">
          <span>© {year} Limitless Cricket Academy</span>
        </div>
      </div>
    </footer>
  );
}
