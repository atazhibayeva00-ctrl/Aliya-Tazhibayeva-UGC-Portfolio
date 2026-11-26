import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CHARACTERS } from "../content";

// Adapted from the supplied CharacterSwitcherCard: tap or click (or press Enter / ArrowRight) to switch cards.
export default function ProfileCard() {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const timeout = useRef<number | undefined>(undefined);
  const character = CHARACTERS[index];

  function next() {
    if (leaving) return;
    setLeaving(true);
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => {
      setIndex((c) => (c + 1) % CHARACTERS.length);
      setLeaving(false);
    }, 120);
  }
  useEffect(() => () => window.clearTimeout(timeout.current), []);

  return (
    <button
      aria-label={`Current card: ${character.name}. Show next card.`}
      className="csc-card"
      onClick={next}
      onKeyDown={(e) => e.key === "ArrowRight" && next()}
      style={{ "--accent": character.accent } as CSSProperties}
      type="button"
    >
      <span className="csc-index">{String(index + 1).padStart(2, "0")} / {String(CHARACTERS.length).padStart(2, "0")}</span>
      <span className="csc-portrait">
        <img alt={character.alt} className={leaving ? "is-leaving" : ""} key={character.image} src={character.image} />
        <i />
      </span>
      <span className="csc-copy"><b>{character.name}</b><small>{character.note}</small></span>
      <span className="csc-action">Next card <span aria-hidden="true">→</span></span>
    </button>
  );
}
