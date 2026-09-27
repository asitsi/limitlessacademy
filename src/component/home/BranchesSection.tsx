"use client";

import { useState } from "react";
import { branches } from "./data";

export default function BranchesSection() {
  const [activeBranch, setActiveBranch] = useState(0);
  const selectedBranch = branches[activeBranch];
  const selectedMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(selectedBranch.mapQuery)}&output=embed`;
  const selectedDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedBranch.mapQuery)}`;

  return (
    <section className="la-pad" id="branches">
      <div className="la-wrap">
        <div className="la-head">
          <div className="la-mark"><i /> Train close to home</div>
          <h2>9+ grounds across Pune.</h2>
          <p>Pick your closest branch - same coaching standard at every one.</p>
        </div>
        <div className="la-branch-pick">
          {branches.map((item, index) => (
            <button className={index === activeBranch ? "la-chip la-on" : "la-chip"} key={item.name} onClick={() => setActiveBranch(index)}>
              {item.name}{item.soon && <span> - new</span>}
            </button>
          ))}
        </div>
        <div className="la-branch-view">
          <div>
            <div className="la-bt">{selectedBranch.soon ? "OPENING NOW" : "BRANCH"}</div>
            <h3>{selectedBranch.name}</h3>
            <p>{selectedBranch.note}</p>
            <div className="la-branch-meta">
              <div><b>{selectedBranch.students.split(" ")[0]}</b><span>{selectedBranch.students.split(" ").slice(1).join(" ") || "players"}</span></div>
              <div><b>{selectedBranch.nets}</b><span>Practice nets</span></div>
              <div><b>{selectedBranch.hours}</b><span>Open daily</span></div>
            </div>
          </div>
          <div className="la-mapbox">
            <iframe
              key={selectedBranch.name}
              title={`${selectedBranch.name} map location`}
              src={selectedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={selectedDirectionsUrl} target="_blank" rel="noopener noreferrer">
              Open {selectedBranch.name} in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
