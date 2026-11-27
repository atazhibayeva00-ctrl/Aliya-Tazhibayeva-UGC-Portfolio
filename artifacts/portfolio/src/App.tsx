import { useEffect, useState } from "react";
import GildedLotusPreloader from "./components/GildedLotusPreloader";
import ProfileCard from "./components/ProfileCard";
import CategoryCoverflow from "./components/CategoryCoverflow";
import VideoCard from "./components/VideoCard";
import { CATEGORIES, CREATOR } from "./content";

export default function App() {
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    document.body.style.overflow = intro ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [intro]);

  const mail = CREATOR.email ? `mailto:${CREATOR.email}` : "";

  return (
    <>
      {intro ? <GildedLotusPreloader onDone={() => setIntro(false)} title={CREATOR.name} tagline="UGC creator · San Francisco" meta="Portfolio · MMXXVI" /> : null}
      <div className="page">
        <header className="nav">
          <span className="nav-mark">{CREATOR.name}</span>
          <nav>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">UGC creator · {CREATOR.city}</p>
            <h1>Real products. Real routines. <em>Content people actually trust.</em></h1>
            <p className="lede">{CREATOR.name} makes honest, scroll-stopping videos for beauty, fashion, lifestyle, and tech brands.</p>
            <div className="tags">
              {[
                { label: "Beauty", tone: "tag-beauty" },
                { label: "Fashion", tone: "tag-fashion" },
                { label: "Lifestyle", tone: "tag-lifestyle" },
                { label: "Tech & Software", tone: "tag-tech" },
              ].map((tag) => <span className={tag.tone} key={tag.label}>{tag.label}</span>)}
            </div>
            <div className="cta">
              <a className="btn btn-solid" href="#contact">Work with me</a>
              <a className="btn" href="#work">Watch my work</a>
            </div>
          </div>
        </section>

        <CategoryCoverflow />

        <section className="about" id="about">
          <h2 className="section-title">About me</h2>
          <div className="about-grid">
            <p className="about-lead">Hi, I'm Aliya.</p>
            <div>
              <p className="about-feature-copy">I create short, honest videos that show how products fit into real life: the skincare I actually reach for, the outfit that works on a busy day, and the apps that quietly make everything easier.</p>
              <p>I'm based in {CREATOR.city} and I care about clear demos, natural delivery, and content that gives viewers a reason to try the product.</p>
              <p className="about-note">Style and smarter everyday living, from beauty and fashion to the tech that earns its place.</p>
            </div>
          </div>
          <ProfileCard />
        </section>

        <section className="work" id="work">
          <h2 className="section-title">Work</h2>
          <p className="work-intro">Hover over a video on desktop, or tap on your phone, to watch it play. Sample videos are self-initiated and not sponsored.</p>
          {CATEGORIES.map((cat) => (
            <div className="cat" key={cat.id}>
              <div className="cat-head">
                <h3>{cat.name}</h3>
                <p>{cat.blurb}</p>
              </div>
              {cat.clips.length ? (
                <div className="clips">{cat.clips.map((c) => <VideoCard clip={c} key={c.id} />)}</div>
              ) : (
                <div className="soon"><span>{cat.soonNote}</span></div>
              )}
            </div>
          ))}
        </section>

        <section className="pitch pitch-redesign">
          <p className="pitch-label">Creative partnerships · {CREATOR.city}</p>
          <div className="pitch-layout">
            <h2>Let's make something people actually watch.</h2>
            <div className="pitch-aside">
              <p>If your product belongs in someone's routine, I'd love to show it that way. I'm open to collaborations in beauty, fashion, lifestyle, and tech.</p>
              <a className="pitch-action" href="#contact">Start a conversation <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <p className="pitch-footer">Beauty · Fashion · Lifestyle · Tech</p>
        </section>

        <section className="contact" id="contact">
          <h2 className="section-title">Contact</h2>
          <div className="contact-grid">
            <div>
              <p className="contact-label">Email</p>
              {mail ? <a className="contact-link" href={mail}>{CREATOR.email}</a> : <p className="contact-soon">Email coming soon. For now, send me a message on Instagram or TikTok.</p>}
            </div>
            <div>
              <p className="contact-label">Social</p>
              <a className="contact-link" href={CREATOR.instagram} target="_blank" rel="noreferrer">Instagram · @{CREATOR.handle}</a>
              <a className="contact-link" href={CREATOR.tiktok} target="_blank" rel="noreferrer">TikTok · @{CREATOR.handle}</a>
            </div>
          </div>
          <div className="cta">
            <a className="btn btn-solid" href={mail || CREATOR.instagram} target={mail ? undefined : "_blank"} rel="noreferrer">{mail ? "Email me" : "Message me on Instagram"}</a>
          </div>
        </section>

        <footer className="foot">
          <span>© {new Date().getFullYear()} {CREATOR.name}</span>
          <span>{CREATOR.city}</span>
        </footer>
      </div>
    </>
  );
}
