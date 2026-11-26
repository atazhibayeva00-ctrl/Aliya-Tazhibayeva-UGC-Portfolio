import "./_group.css";

const categories = [
  {
    label: "Beauty",
    image: "/__mockup/images/aliya-categories/beauty.jpg",
    alt: "Aliya's beauty routine, captured in soft natural light",
    tone: "flag-beauty",
    index: "01",
  },
  {
    label: "Fashion",
    image: "/__mockup/images/aliya-categories/fashion.jpg",
    alt: "A considered everyday fashion look styled by Aliya",
    tone: "flag-fashion",
    index: "02",
  },
  {
    label: "Lifestyle",
    image: "/__mockup/images/aliya-categories/lifestyle.jpg",
    alt: "A quiet lifestyle moment from Aliya's daily routine",
    tone: "flag-lifestyle",
    index: "03",
  },
  {
    label: "Tech & Software",
    image: "/__mockup/images/aliya-categories/tech.jpg",
    alt: "Aliya using a piece of technology as part of her routine",
    tone: "flag-tech",
    index: "04",
  },
];

export function FlagBadges() {
  return (
    <main className="flag-stage">
      <style>{`
        .flag-stage {
          --flag-ink: #302728;
          --flag-muted: #82736f;
          min-height: 420px;
          padding: 30px clamp(22px, 5vw, 48px) 34px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 92% 0%, rgb(255 249 244 / 80%), transparent 42%),
            linear-gradient(135deg, #e9dfd9 0%, #dfd2cb 100%);
          color: var(--flag-ink);
        }
        .flag-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 18px;
          margin: 0 0 20px;
        }
        .flag-kicker {
          display: block;
          margin-bottom: 5px;
          color: #9b5c62;
          font: 500 9px var(--tag-mono);
          letter-spacing: .19em;
          text-transform: uppercase;
        }
        .flag-title {
          margin: 0;
          font: 500 clamp(22px, 3vw, 30px)/1.04 "Playfair Display", Georgia, serif;
          letter-spacing: -.035em;
        }
        .flag-note {
          max-width: 205px;
          margin: 0 0 2px;
          color: var(--flag-muted);
          font: italic 14px/1.35 "Cormorant Garamond", Georgia, serif;
          text-align: right;
        }
        .flag-gallery {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
        }
        .flag-card {
          position: relative;
          isolation: isolate;
          height: 263px;
          min-width: 0;
          overflow: hidden;
          background: #c9b8af;
          box-shadow: 0 9px 20px rgb(57 39 37 / 11%);
        }
        .flag-photo {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 420ms cubic-bezier(.2,.7,.2,1);
        }
        .flag-card:hover .flag-photo {
          transform: scale(1.045);
        }
        .flag-card::after {
          position: absolute;
          z-index: 0;
          inset: 44% 0 0;
          background: linear-gradient(180deg, transparent, rgb(34 26 27 / 41%));
          content: "";
          pointer-events: none;
        }
        .flag-badge {
          position: absolute;
          z-index: 1;
          right: 0;
          bottom: 24px;
          display: flex;
          align-items: center;
          width: calc(100% - 14px);
          min-height: 46px;
          padding: 8px 22px 8px 13px;
          clip-path: polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%);
          background: var(--flag-color);
          color: #fffaf5;
          box-shadow: 0 4px 12px rgb(31 21 22 / 18%);
          font: 500 clamp(10px, 1.05vw, 12px)/1.15 var(--tag-mono);
          letter-spacing: .045em;
          text-transform: uppercase;
        }
        .flag-index {
          position: absolute;
          top: 10px;
          left: 10px;
          z-index: 1;
          padding: 5px 7px 4px;
          border: 1px solid rgb(255 250 245 / 55%);
          background: rgb(48 39 40 / 34%);
          color: #fffaf5;
          font: 400 9px var(--tag-mono);
          letter-spacing: .1em;
          backdrop-filter: blur(6px);
        }
        .flag-beauty { --flag-color: #a84f65; }
        .flag-fashion { --flag-color: #9b7720; }
        .flag-lifestyle { --flag-color: #607967; }
        .flag-tech { --flag-color: #64778a; }
        @media (max-width: 620px) {
          .flag-stage { min-height: 420px; padding: 26px 20px; }
          .flag-heading { align-items: start; flex-direction: column; gap: 7px; margin-bottom: 14px; }
          .flag-note { max-width: none; text-align: left; }
          .flag-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
          .flag-card { height: 145px; }
          .flag-badge { bottom: 12px; min-height: 36px; padding: 7px 19px 7px 10px; font-size: 9px; }
        }
      `}</style>
      <header className="flag-heading">
        <div>
          <span className="flag-kicker">Aliya Tazhibayeva · San Francisco</span>
          <h1 className="flag-title">Made for real routines.</h1>
        </div>
        <p className="flag-note">Four ways a good find fits into the day.</p>
      </header>
      <section className="flag-gallery" aria-label="Content categories">
        {categories.map((category) => (
          <article className={`flag-card ${category.tone}`} key={category.label}>
            <img className="flag-photo" src={category.image} alt={category.alt} />
            <span className="flag-index" aria-hidden="true">{category.index}</span>
            <span className="flag-badge">{category.label}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
