"use client";

import { useState } from "react";
import { branches, programs } from "./data";
import { CheckIcon } from "./ui";

const scriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;

export default function BookingSection() {
  const [step, setStep] = useState(1);
  const [branch, setBranch] = useState("");
  const [program, setProgram] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [submittedName, setSubmittedName] = useState("");
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nextStep = () => {
    if (step === 1) {
      const nextErrors = { branch: !branch, program: !program };
      setErrors(nextErrors);
      if (nextErrors.branch || nextErrors.program) return;
      setStep(2);
    }

    if (step === 2) {
      const digits = phone.replace(/\D/g, "");
      const nextErrors = { name: !name.trim(), phone: digits.length !== 10, age: !age.trim() };
      setErrors(nextErrors);
      if (nextErrors.name || nextErrors.phone || nextErrors.age) return;
      setStep(3);
    }
  };

  const submitForm = async () => {
    setSubmitError("");
    setIsSubmitting(true);

    if (!scriptUrl) {
      setSubmitError("Google Sheet submission URL is not configured.");
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData();
    formData.append("inputName", name.trim());
    formData.append("inputEmail", phone.replace(/\D/g, ""));
    formData.append("subject", program);
    formData.append("message", `Branch: ${branch}\nAge: ${age}`);

    try {
      const response = await fetch(scriptUrl, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to submit booking.");
      }

      setSubmittedName(name.trim().split(" ")[0] || "there");
      setStep(4);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="la-book la-pad" id="book">
      <div className="la-wrap">
        <div className="la-book-grid">
          <div className="la-book-copy">
            <h2>Your first class is on us.</h2>
            <p>Book a free trial. Meet the coaches, get on the pitch, and see the difference before you commit.</p>
            <ul>
              <li><CheckIcon /> A full trial session with an ICC-certified coach</li>
              <li><CheckIcon /> An honest read on where your game stands</li>
              <li><CheckIcon /> No pressure, no fees to try</li>
            </ul>
          </div>
          <div className="la-form-card">
            <div className="la-steps-bar"><i className="la-done" /><i className={step >= 2 ? "la-done" : ""} /><i className={step >= 3 ? "la-done" : ""} /></div>
            {step === 1 && (
              <div className="la-step">
                <h3>Pick a branch & program</h3>
                <p className="la-sub">Where would you like to train?</p>
                <div className={errors.branch ? "la-field la-bad" : "la-field"}>
                  <label htmlFor="selBranch">Branch</label>
                  <select id="selBranch" value={branch} onChange={(event) => setBranch(event.target.value)}>
                    <option value="">Select a branch...</option>
                    {branches.map((item) => <option key={item.name} value={item.name}>{item.name}{item.soon ? " (new)" : ""}</option>)}
                  </select>
                  <div className="la-err">Please choose a branch.</div>
                </div>
                <div className={errors.program ? "la-field la-bad" : "la-field"}>
                  <label>Program</label>
                  <div className="la-opt-row">
                    {programs.map((item) => <button type="button" key={item} className={program === item ? "la-opt la-sel" : "la-opt"} onClick={() => setProgram(item)}>{item.replace(" Academy", "").replace("Personal ", "")}</button>)}
                  </div>
                  <div className="la-err">Please pick a program.</div>
                </div>
                <div className="la-form-nav"><button className="la-btn" onClick={nextStep}>Continue</button></div>
              </div>
            )}
            {step === 2 && (
              <div className="la-step">
                <h3>Your details</h3>
                <p className="la-sub">So a coach can confirm your slot.</p>
                <div className={errors.name ? "la-field la-bad" : "la-field"}>
                  <label htmlFor="nm">Player / parent name</label>
                  <input id="nm" value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Aryan Kulkarni" autoComplete="name" />
                  <div className="la-err">Please enter a name.</div>
                </div>
                <div className={errors.phone ? "la-field la-bad" : "la-field"}>
                  <label htmlFor="ph">Phone (WhatsApp)</label>
                  <input id="ph" type="tel" inputMode="numeric" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="10-digit mobile number" autoComplete="tel" />
                  <div className="la-err">Enter a valid 10-digit number.</div>
                </div>
                <div className={errors.age ? "la-field la-bad" : "la-field"}>
                  <label htmlFor="ag">Player age</label>
                  <input id="ag" type="number" min="4" max="70" value={age} onChange={(event) => setAge(event.target.value)} placeholder="e.g. 12" />
                  <div className="la-err">Please enter an age.</div>
                </div>
                <div className="la-form-nav"><button className="la-btn la-ghost" onClick={() => setStep(1)}>Back</button><button className="la-btn" onClick={nextStep}>Review</button></div>
              </div>
            )}
            {step === 3 && (
              <div className="la-step">
                <h3>Confirm your trial</h3>
                <p className="la-sub">Check the details and book.</p>
                <div className="la-review">
                  <div><span>Branch</span><b>{branch}</b></div>
                  <div><span>Program</span><b>{program}</b></div>
                  <div><span>Name</span><b>{name}</b></div>
                  <div><span>Phone</span><b>+91 {phone.replace(/\D/g, "")}</b></div>
                  <div><span>Age</span><b>{age}</b></div>
                </div>
                {submitError && <p className="la-submit-error">{submitError}</p>}
                <div className="la-form-nav">
                  <button className="la-btn la-ghost" onClick={() => setStep(2)} disabled={isSubmitting}>Back</button>
                  <button className="la-btn" onClick={submitForm} disabled={isSubmitting}>{isSubmitting ? "Booking..." : "Book my free trial"}</button>
                </div>
              </div>
            )}
            {step === 4 && (
              <div className="la-success">
                <svg className="la-ring" viewBox="0 0 88 88"><circle cx="44" cy="44" r="38" /><path d="M28 45l11 11 22-24" /></svg>
                <h3>You are in!</h3>
                <p>Thanks {submittedName} - a Limitless coach will WhatsApp you shortly to lock your trial slot at <b>{branch}</b>.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
