import { quotes } from "./data";

export default function TestimonialsSection() {
  const duplicatedQuotes = [...quotes, ...quotes];

  return (
    <section className="la-pad" id="voices">
      <div className="la-wrap">
        <div className="la-head">
          <div className="la-mark"><i /> What parents say</div>
          <h2>Results you can hear.</h2>
        </div>
      </div>
      <div className="la-marquee">
        <div className="la-track">
          {duplicatedQuotes.map((quote, index) => (
            <div className="la-quote" key={`${quote.name}-${index}`}>
              <div className="la-stars">★★★★★</div>
              <p>"{quote.text}"</p>
              <div className="la-who">
                <div className="la-av">{quote.name[0]}</div>
                <div><b>{quote.name}</b><span>{quote.role}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
