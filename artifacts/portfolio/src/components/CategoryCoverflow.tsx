import { useRef, useState } from "react";
import { CATEGORIES } from "../content";

export default function CategoryCoverflow() {
  const [active, setActive] = useState(0);
  const dragStart = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const step = (direction: number) => setActive((current) => (current + direction + CATEGORIES.length) % CATEGORIES.length);
  const select = (index: number) => setActive(index);

  return (
    <section className="category-showcase" aria-label="Portfolio categories">
      <header className="cf-heading">
        <div>
          <p className="cf-kicker">Aliya Tazhibayeva · San Francisco</p>
          <h2 className="cf-title">A life, in four frames.</h2>
        </div>
        <p className="cf-location">UGC · everyday, considered</p>
      </header>

      <div
        className="cf-stage"
        role="region"
        aria-label="Portfolio categories carousel"
        aria-roledescription="carousel"
        tabIndex={0}
        data-testid="region-category-coverflow"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
        }}
        onPointerDown={(event) => {
          dragStart.current = event.clientX;
          suppressClick.current = false;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerUp={(event) => {
          if (dragStart.current !== null && Math.abs(event.clientX - dragStart.current) > 35) {
            step(event.clientX < dragStart.current ? 1 : -1);
            suppressClick.current = true;
          }
          dragStart.current = null;
        }}
        onPointerCancel={() => { dragStart.current = null; }}
      >
        {CATEGORIES.map((category, index) => {
          let offset = index - active;
          if (offset > CATEGORIES.length / 2) offset -= CATEGORIES.length;
          if (offset < -CATEGORIES.length / 2) offset += CATEGORIES.length;
          const distance = Math.abs(offset);
          const hidden = distance > 1;

          return (
            <button
              className="cf-card"
              key={category.id}
              type="button"
              data-category={category.id}
              data-testid={`button-category-${category.id}`}
              aria-label={`Select ${category.name} category`}
              aria-current={index === active ? "true" : undefined}
              tabIndex={hidden ? -1 : 0}
              onClick={() => {
                if (suppressClick.current) {
                  suppressClick.current = false;
                  return;
                }
                select(index);
              }}
              style={{
                transform: `translate(-50%, -50%) translateX(calc(${offset} * var(--cf-pitch))) translateZ(${-distance * 110}px) rotateY(${-offset * 44}deg)`,
                opacity: hidden ? 0 : index === active ? 1 : 0.9,
                zIndex: 10 - distance,
                pointerEvents: hidden ? "none" : "auto",
              }}
            >
              <img src={category.photo} alt={category.photoAlt} draggable={false} />
              <span className="cf-flag">{category.name}</span>
            </button>
          );
        })}
      </div>

      <footer className="cf-bottom">
        <p className="cf-caption" aria-live="polite">{CATEGORIES[active].blurb}</p>
        <nav className="cf-pagination" aria-label="Choose a category">
          {CATEGORIES.map((category, index) => (
            <button
              className="cf-dot"
              key={category.id}
              type="button"
              data-testid={`button-category-page-${category.id}`}
              aria-label={`Go to ${category.name}`}
              aria-current={index === active}
              onClick={() => select(index)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </nav>
        <div className="cf-controls">
          <button className="cf-arrow" type="button" aria-label="Previous category" data-testid="button-category-previous" onClick={() => step(-1)}>‹</button>
          <button className="cf-arrow" type="button" aria-label="Next category" data-testid="button-category-next" onClick={() => step(1)}>›</button>
        </div>
      </footer>
    </section>
  );
}
