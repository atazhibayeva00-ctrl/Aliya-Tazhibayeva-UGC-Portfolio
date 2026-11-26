import type { CSSProperties } from "react";
import { asset } from "../content";

export default function ProfileCard() {
  const glowPhoto = asset("photos/glow.jpg");
  const glowAccent = "#b9d9e8";

  return (
    <section className="profile-story profile-story-single" aria-label="Aliya's Glow profile">
      <div className="profile-sticky">
        <div className="profile-chapter">
          <p className="profile-hint">Profile portrait · San Francisco</p>
        </div>
        <figure className="csc-card" style={{ "--accent": glowAccent } as CSSProperties}>
          <span className="csc-portrait">
            <img alt="Aliya outdoors in dappled light" src={glowPhoto} className="photo-active" />
            <i />
          </span>
          <figcaption className="csc-copy"><b>Beauty, up close</b></figcaption>
        </figure>
      </div>
      <div className="profile-steps">
        <article className="profile-step current">
          <h3>Clear demos. Natural delivery.</h3>
          <p>Skincare textures, application, and honest product demos.</p>
        </article>
      </div>
    </section>
  );
}
