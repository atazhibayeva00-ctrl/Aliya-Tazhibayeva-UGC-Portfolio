import "./_group.css";
import "./Redesign.css";

export function Redesign() {
  return (
    <main className="pitch-preview">
      <section className="pitch pitch-redesign">
        <p className="pitch-label">Creative partnerships · San Francisco</p>
        <div className="pitch-layout">
          <h2>Let's make something people actually watch.</h2>
          <div className="pitch-aside">
            <p>
              If your product belongs in someone's routine, I'd love to show it
              that way. I'm open to collaborations in beauty, fashion, lifestyle,
              and tech.
            </p>
            <a className="pitch-action" href="#contact">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <p className="pitch-footer">Beauty · Fashion · Lifestyle · Tech</p>
      </section>
    </main>
  );
}
