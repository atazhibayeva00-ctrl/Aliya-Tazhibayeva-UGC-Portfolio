import { useState } from "react";
import "./_group.css";

const categories = [
  {
    name: "Beauty",
    image: "/__mockup/images/aliya-categories/beauty.jpg",
    alt: "Aliya holding a sunscreen product during her skincare routine",
    note: "The little rituals that make a day feel like yours.",
    number: "01",
  },
  {
    name: "Fashion",
    image: "/__mockup/images/aliya-categories/fashion.jpg",
    alt: "Aliya in a red jacket on a city street",
    note: "Personal style, worn out in the real world.",
    number: "02",
  },
  {
    name: "Lifestyle",
    image: "/__mockup/images/aliya-categories/lifestyle.jpg",
    alt: "Aliya beneath a tunnel of lights on an evening out",
    note: "Places, plans, and the moments between them.",
    number: "03",
  },
  {
    name: "Tech & Software",
    image: "/__mockup/images/aliya-categories/tech.jpg",
    alt: "Aliya using her laptop at a bright home workspace",
    note: "Useful tools, shown in the flow of a real workday.",
    number: "04",
  },
];

export function Coverflow() {
  const [active, setActive] = useState(0);
  const [dragStart, setDragStart] = useState<number | null>(null);

  const step = (direction: number) => {
    setActive((current) => (current + direction + categories.length) % categories.length);
  };

  const select = (index: number) => setActive(index);

  return (
    <main className="aliya-coverflow">
      <style>{`
        .aliya-coverflow {
          --cf-ink: #34282b;
          --cf-muted: #877a78;
          --cf-rose: #a95466;
          --cf-paper: #eee5df;
          position: relative;
          display: flex;
          min-height: 420px;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          padding: 25px 42px 18px;
          color: var(--cf-ink);
          background:
            radial-gradient(ellipse at 50% 57%, #f8f0eb 0%, transparent 47%),
            linear-gradient(135deg, #e9ded7 0%, #e2d4cd 100%);
          font-family: "Playfair Display", Georgia, serif;
        }
        .aliya-coverflow::before {
          position: absolute;
          inset: 0;
          pointer-events: none;
          content: "";
          opacity: .22;
          background-image: repeating-linear-gradient(0deg, transparent 0 3px, rgb(72 49 48 / 3%) 3px 4px);
        }
        .cf-heading, .cf-deck, .cf-stage, .cf-bottom { position: relative; z-index: 1; }
        .cf-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 20px;
        }
        .cf-kicker {
          margin: 0 0 4px;
          color: var(--cf-rose);
          font: 500 9px/1.2 "JetBrains Mono", monospace;
          letter-spacing: .18em;
          text-transform: uppercase;
        }
        .cf-title {
          margin: 0;
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 500;
          letter-spacing: -.045em;
          line-height: 1;
        }
        .cf-location {
          margin: 0 0 2px;
          color: #776b69;
          font: 10px/1.4 "JetBrains Mono", monospace;
          letter-spacing: .08em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .cf-stage {
          position: relative;
          height: 244px;
          margin: 1px -12px 0;
          perspective: 900px;
          touch-action: pan-y;
          outline: none;
        }
        .cf-stage:focus-visible { outline: 1px solid var(--cf-rose); outline-offset: 4px; }
        .cf-card {
          position: absolute;
          top: 50%;
          left: 50%;
          width: clamp(142px, 20vw, 184px);
          height: 222px;
          padding: 0;
          overflow: hidden;
          border: 1px solid rgb(255 248 241 / 72%);
          border-radius: 3px;
          background: #d1bfba;
          box-shadow: 0 13px 27px rgb(64 42 41 / 19%), 0 2px 5px rgb(64 42 41 / 10%);
          cursor: pointer;
          transform-style: preserve-3d;
          transition: transform 480ms cubic-bezier(.2,.72,.2,1), opacity 380ms ease, filter 380ms ease;
          will-change: transform, opacity;
        }
        .cf-card img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          user-select: none;
          -webkit-user-drag: none;
        }
        .cf-card::after {
          position: absolute;
          inset: 45% 0 0;
          content: "";
          background: linear-gradient(transparent, rgb(28 20 22 / 66%));
          pointer-events: none;
        }
        .cf-card-label {
          position: absolute;
          z-index: 1;
          right: 13px;
          bottom: 13px;
          left: 13px;
          color: #fff8f1;
          text-align: left;
          text-shadow: 0 1px 5px rgb(0 0 0 / 20%);
        }
        .cf-card-label small {
          display: block;
          margin-bottom: 3px;
          font: 9px/1.1 "JetBrains Mono", monospace;
          letter-spacing: .14em;
        }
        .cf-card-label strong {
          display: block;
          font-size: 19px;
          font-weight: 500;
          letter-spacing: -.03em;
          line-height: 1.1;
        }
        .cf-bottom {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 12px;
          min-height: 39px;
          border-top: 1px solid rgb(99 73 70 / 22%);
          padding-top: 10px;
        }
        .cf-caption {
          margin: 0;
          color: #665856;
          font-size: 12px;
          font-style: italic;
          line-height: 1.25;
        }
        .cf-pagination {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .cf-dot {
          width: 20px;
          height: 24px;
          padding: 0;
          border: 0;
          background: transparent;
          color: #887976;
          cursor: pointer;
          font: 9px "JetBrains Mono", monospace;
          opacity: .55;
        }
        .cf-dot[aria-current="true"] { color: var(--cf-rose); opacity: 1; }
        .cf-controls { display: flex; justify-content: flex-end; gap: 7px; }
        .cf-arrow {
          display: grid;
          width: 31px;
          height: 31px;
          place-items: center;
          border: 1px solid rgb(91 67 66 / 34%);
          border-radius: 50%;
          background: rgb(255 248 241 / 28%);
          color: var(--cf-ink);
          cursor: pointer;
          font: 17px/1 Georgia, serif;
          transition: background 160ms ease, color 160ms ease, transform 160ms ease;
        }
        .cf-arrow:hover { transform: translateY(-1px); background: var(--cf-ink); color: #f8eee7; }
        .cf-arrow:focus-visible, .cf-dot:focus-visible, .cf-card:focus-visible {
          outline: 2px solid var(--cf-rose);
          outline-offset: 3px;
        }
        @media (max-width: 600px) {
          .aliya-coverflow { min-height: 420px; padding: 22px 20px 16px; }
          .cf-location { display: none; }
          .cf-heading { align-items: start; }
          .cf-stage { height: 256px; margin: 0 -20px; }
          .cf-card { width: clamp(132px, 42vw, 170px); height: 218px; }
          .cf-bottom { grid-template-columns: 1fr auto; }
          .cf-caption { grid-column: 1 / -1; grid-row: 1; }
          .cf-pagination { grid-column: 1; grid-row: 2; }
          .cf-controls { grid-column: 2; grid-row: 2; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cf-card, .cf-arrow { transition: none; }
        }
      `}</style>

      <header className="cf-heading">
        <div>
          <p className="cf-kicker">Aliya Tazhibayeva · San Francisco</p>
          <h1 className="cf-title">A life, in four frames.</h1>
        </div>
        <p className="cf-location">UGC · everyday, considered</p>
      </header>

      <section
        className="cf-stage"
        role="region"
        aria-label="Portfolio categories carousel"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
        }}
        onPointerDown={(event) => setDragStart(event.clientX)}
        onPointerUp={(event) => {
          if (dragStart !== null && Math.abs(event.clientX - dragStart) > 35) {
            step(event.clientX < dragStart ? 1 : -1);
          }
          setDragStart(null);
        }}
        onPointerCancel={() => setDragStart(null)}
      >
        {categories.map((category, index) => {
          let offset = index - active;
          if (offset > categories.length / 2) offset -= categories.length;
          if (offset < -categories.length / 2) offset += categories.length;
          const distance = Math.abs(offset);
          const hidden = distance > 1;
          return (
            <button
              className="cf-card"
              key={category.name}
              type="button"
              aria-label={`Select ${category.name} category`}
              aria-current={index === active ? "true" : undefined}
              tabIndex={hidden ? -1 : 0}
              onClick={() => select(index)}
              style={{
                transform: `translate(-50%, -50%) translateX(${offset * 145}px) translateZ(${-distance * 95}px) rotateY(${-offset * 34}deg) scale(${index === active ? 1 : 0.88})`,
                opacity: hidden ? 0 : index === active ? 1 : 0.76,
                zIndex: 10 - distance,
                filter: index === active ? "saturate(1)" : "saturate(.78)",
                pointerEvents: hidden ? "none" : "auto",
              }}
            >
              <img src={category.image} alt={category.alt} draggable={false} />
              <span className="cf-card-label">
                <small>{category.number} / 04</small>
                <strong>{category.name}</strong>
              </span>
            </button>
          );
        })}
      </section>

      <footer className="cf-bottom">
        <p className="cf-caption" aria-live="polite">{categories[active].note}</p>
        <nav className="cf-pagination" aria-label="Choose a category">
          {categories.map((category, index) => (
            <button
              className="cf-dot"
              key={category.name}
              type="button"
              aria-label={`Go to ${category.name}`}
              aria-current={index === active}
              onClick={() => select(index)}
            >
              {category.number}
            </button>
          ))}
        </nav>
        <div className="cf-controls">
          <button className="cf-arrow" type="button" aria-label="Previous category" onClick={() => step(-1)}>‹</button>
          <button className="cf-arrow" type="button" aria-label="Next category" onClick={() => step(1)}>›</button>
        </div>
      </footer>
    </main>
  );
}
