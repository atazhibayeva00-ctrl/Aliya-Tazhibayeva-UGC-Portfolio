import type { CSSProperties } from "react";
import { asset } from "../content";

export default function ProfileCard() {
  const glowPhoto = asset("photos/glow.jpg");
  const glowAccent = "#b9d9e8";

  return (
    <figure className="csc-card about-portrait" style={{ "--accent": glowAccent } as CSSProperties}>
      <span className="csc-portrait">
        <img alt="Aliya outdoors in dappled light" src={glowPhoto} />
        <i aria-hidden="true" />
      </span>
      <figcaption className="csc-copy"><b>Beauty, up close</b></figcaption>
    </figure>
  );
}
