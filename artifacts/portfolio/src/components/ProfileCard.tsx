import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CHARACTERS } from "../content";

export default function ProfileCard() {
  const [index, setIndex] = useState(0);
  const steps = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const rows = steps.current?.querySelectorAll<HTMLElement>("[data-step]");
      if (!rows) return;
      const target = window.innerHeight * 0.55;
      let nearest = 0, distance = Infinity;
      rows.forEach((row, i) => {
        const r = row.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - target);
        if (d < distance) { distance = d; nearest = i; }
      });
      setIndex(nearest);
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, []);

  const character = CHARACTERS[index];
  const descriptions = [
    "Beauty, up close: skincare textures, application, and honest product demos.",
    "Fashion for real days: outfits, thoughtful details, and personal style.",
    "The tools behind the routine: useful apps, software, and everyday tech.",
    "A little everyday discovery: city outings, daily moments, and lifestyle.",
  ];

  return (
    <section className="profile-story" aria-label="Meet Aliya in four photos">
      <div className="profile-sticky">
        <div className="profile-chapter">
          <p className="profile-hint">Four sides of Aliya · Scroll to switch ↓</p>
          <div className="profile-chapter-heading">
            <span className="profile-count">{String(index + 1).padStart(2, "0")}<small> / 04</small></span>
            <strong key={character.name}>{character.name}</strong>
          </div>
          <div className="profile-progress" aria-hidden="true">
            {CHARACTERS.map((c, i) => <span key={c.name} className={i <= index ? "filled" : ""} />)}
          </div>
        </div>
        <div className="csc-card" style={{ "--accent": character.accent } as CSSProperties}>
          <span className="csc-index">{String(index + 1).padStart(2, "0")} / 04</span>
          <span className="csc-portrait">
            {CHARACTERS.map((c, i) => (
              <img key={c.image} alt={c.alt} src={c.image} className={i === index ? "photo-active" : "photo-hidden"} />
            ))}
            <i />
          </span>
          <span className="csc-copy"><b>{character.name}</b><small>{character.note}</small></span>
        </div>
        <div className="profile-tabs" role="group" aria-label="Choose a photo">
          {CHARACTERS.map((c, i) => (
            <button key={c.name} type="button" aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                const row = steps.current?.querySelectorAll<HTMLElement>("[data-step]")[i];
                row?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
              }}>
              <img src={c.image} alt="" /><span>{c.name.replace("THE ", "")}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="profile-steps" ref={steps}>
        {CHARACTERS.map((c, i) => (
          <div key={c.name} data-step={i} className={i === index ? "profile-step current" : "profile-step"}>
            <span className="profile-step-number">0{i + 1}</span>
            <h3>{c.name}</h3><p>{descriptions[i]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
