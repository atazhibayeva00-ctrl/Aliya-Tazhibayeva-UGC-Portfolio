import { useRef, useState } from "react";
import "./_group.css";

const categories = [
  {
    id: "beauty",
    name: "Beauty",
    image: "/__mockup/images/aliya-profile-coverflow/beauty-flag.webp",
    alt: "Aliya taking a close selfie outdoors on a tree-lined walkway",
    note: "Texture, application, and the real result.",
  },
  {
    id: "fashion",
    name: "Fashion",
    image: "/__mockup/images/aliya-profile-coverflow/edit.jpg",
    alt: "Aliya in a red jacket on a city street",
    note: "Outfits styled for real days.",
  },
  {
    id: "lifestyle",
    name: "Lifestyle",
    image: "/__mockup/images/aliya-profile-coverflow/outing.jpg",
    alt: "Aliya in a tunnel of lights",
    note: "Products in a day that looks lived in.",
  },
  {
    id: "tech",
    name: "Tech & Software",
    image: "/__mockup/images/aliya-profile-coverflow/setup.jpg",
    alt: "Aliya working on a laptop in a pink striped shirt",
    note: "Clear walkthroughs of tools that save time.",
  },
];

function GlowProfile() {
  return (
    <section className="profile-story profile-story-single" aria-label="Aliya's profile photo">
      <div className="profile-sticky">
        <div className="profile-chapter">
          <p className="profile-hint">Profile portrait · San Francisco</p>
          <div className="profile-chapter-heading">
            <span className="profile-count">01<small> / 01</small></span>
          </div>
          <div className="profile-progress" aria-hidden="true"><span className="filled" /></div>
        </div>
        <figure className="csc-card">
          <span className="csc-index">01 / 01</span>
          <span className="csc-portrait"><img src="/__mockup/images/aliya-profile-coverflow/glow.jpg" alt="Aliya outdoors in dappled light" /><i /></span>
          <figcaption className="csc-copy"><b>THE GLOW</b><small>Beauty, up close</small></figcaption>
        </figure>
      </div>
      <div className="profile-steps">
        <article className="profile-step current">
          <span className="profile-step-number">01</span>
          <h3>THE GLOW</h3>
          <p>Beauty, up close: skincare textures, application, and honest product demos.</p>
        </article>
      </div>
    </section>
  );
}

function CategoryCoverflow() {
  const [active, setActive] = useState(0);
  const dragStart = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const step = (direction: number) => setActive((current) => (current + direction + categories.length) % categories.length);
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
          }
          if (event.key === "ArrowRight") {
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
        {categories.map((category, index) => {
          let offset = index - active;
          if (offset > categories.length / 2) offset -= categories.length;
          if (offset < -categories.length / 2) offset += categories.length;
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
                transform: `translate(-50%, -50%) translateX(calc(${offset} * var(--cf-pitch))) translateZ(${-distance * 95}px) rotateY(${-offset * 34}deg) scale(${index === active ? 1 : 0.88})`,
                opacity: hidden ? 0 : index === active ? 1 : 0.76,
                zIndex: 10 - distance,
                filter: index === active ? "saturate(1)" : "saturate(.78)",
                pointerEvents: hidden ? "none" : "auto",
              }}
            >
              <img src={category.image} alt={category.alt} draggable={false} />
              <span className="cf-card-index">{String(index + 1).padStart(2, "0")} / 04</span>
              <span className="cf-flag">{category.name}</span>
            </button>
          );
        })}
      </div>

      <footer className="cf-bottom">
        <p className="cf-caption" aria-live="polite">{categories[active].note}</p>
        <nav className="cf-pagination" aria-label="Choose a category">
          {categories.map((category, index) => (
            <button
              className="cf-dot"
              key={category.id}
              type="button"
              data-testid={`button-category-page-${category.id}`}
              aria-label={`Go to ${category.name}`}
              aria-current={index === active}
              onClick={() => select(index)}
            >
              {String(index + 1).padStart(2, "0")}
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

export function ProfileWithFlags() {
  return (
    <main className="profile-mockup">
      <div className="profile-content">
        <GlowProfile />
        <CategoryCoverflow />
      </div>
    </main>
  );
}
