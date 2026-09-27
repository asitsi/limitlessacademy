"use client";

import { useEffect, useState } from "react";

export default function StatsSection() {
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const target = document.getElementById("la-stats");
    if (!target) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;

      const ends = [9, 500, 14, 98];
      const start = performance.now();
      const tick = (time: number) => {
        const progress = Math.min((time - start) / 1400, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(ends.map((value) => Math.round(value * eased)));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.55 });

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="la-stats la-pad" id="la-stats">
      <div className="la-wrap">
        <div className="la-stat-row">
          <div className="la-stat"><b>{counts[0]}<span>+</span></b><small>Branches in Pune</small></div>
          <div className="la-stat"><b>{counts[1]}<span>+</span></b><small>Active players</small></div>
          <div className="la-stat"><b>{counts[2]}<span>k</span></b><small>Coaching hours a year</small></div>
          <div className="la-stat"><b>{counts[3]}<span>%</span></b><small>Parents renew</small></div>
        </div>
      </div>
    </section>
  );
}
