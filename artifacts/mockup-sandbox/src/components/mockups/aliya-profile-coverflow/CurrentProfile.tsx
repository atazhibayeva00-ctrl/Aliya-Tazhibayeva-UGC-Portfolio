import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./_group.css";

const characters = [
  { name: "THE GLOW", note: "Beauty, up close", image: "/__mockup/images/aliya-profile-coverflow/glow.jpg", alt: "Aliya outdoors in dappled light", accent: "#b9d9e8" },
  { name: "THE EDIT", note: "Outfits with intent", image: "/__mockup/images/aliya-profile-coverflow/edit.jpg", alt: "Aliya in a red jacket on a city street", accent: "#e5c95c" },
  { name: "THE SETUP", note: "Tech that earns its place", image: "/__mockup/images/aliya-profile-coverflow/setup.jpg", alt: "Aliya working on a laptop in a pink striped shirt", accent: "#d7b2c4" },
  { name: "THE OUTING", note: "Everyday, elevated", image: "/__mockup/images/aliya-profile-coverflow/outing.jpg", alt: "Aliya in a tunnel of lights", accent: "#a8cbd2" },
];

const descriptions = [
  "Beauty, up close: skincare textures, application, and honest product demos.",
  "Fashion for real days: outfits, thoughtful details, and personal style.",
  "The tools behind the routine: useful apps, software, and everyday tech.",
  "A little everyday discovery: city outings, daily moments, and lifestyle.",
];

function ExtractedProfileCard() {
  const [index, setIndex] = useState(0);
  const steps = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const rows = steps.current?.querySelectorAll<HTMLElement>("[data-step]");
      if (!rows) return;
      const target = window.innerHeight * 0.55;
      let nearest = 0;
      let distance = Infinity;
      rows.forEach((row, i) => {
        const rect = row.getBoundingClientRect();
        const currentDistance = Math.abs(rect.top + rect.height / 2 - target);
        if (currentDistance < distance) {
          distance = currentDistance;
          nearest = i;
        }
      });
      setIndex(nearest);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const character = characters[index];

  return (
    <section className="profile-story" aria-label="Meet Aliya in four photos">
      <div className="profile-sticky">
        <div className="profile-chapter">
          <p className="profile-hint">Four sides of Aliya · Scroll to switch ↓</p>
          <div className="profile-chapter-heading">
            <span className="profile-count">{String(index + 1).padStart(2, "0")}<small> / 04</small></span>
          </div>
          <div className="profile-progress" aria-hidden="true">
            {characters.map((item, i) => <span key={item.name} className={i <= index ? "filled" : ""} />)}
          </div>
        </div>
        <figure className="csc-card" style={{ "--accent": character.accent } as CSSProperties}>
          <span className="csc-index">{String(index + 1).padStart(2, "0")} / 04</span>
          <span className="csc-portrait">
            {characters.map((item, i) => (
              <img key={item.image} alt={item.alt} src={item.image} className={i === index ? "photo-active" : "photo-hidden"} />
            ))}
            <i />
          </span>
          <figcaption className="csc-copy"><b>{character.name}</b><small>{character.note}</small></figcaption>
        </figure>
        <div className="profile-tabs" role="group" aria-label="Choose a photo">
          {characters.map((item, i) => (
            <button key={item.name} type="button" aria-pressed={i === index} data-testid={`profile-tab-${item.name.toLowerCase().replaceAll(" ", "-")}`}
              onClick={() => {
                setIndex(i);
                const row = steps.current?.querySelectorAll<HTMLElement>("[data-step]")[i];
                row?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
              }}>
              <img src={item.image} alt="" /><span>{item.name.replace("THE ", "")}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="profile-steps" ref={steps}>
        {characters.map((item, i) => (
          <article key={item.name} data-step={i} className={i === index ? "profile-step current" : "profile-step"}>
            <span className="profile-step-number">0{i + 1}</span>
            <h3>{item.name}</h3><p>{descriptions[i]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CurrentProfile() {
  return <main className="profile-mockup"><div className="profile-content"><ExtractedProfileCard /></div></main>;
}
