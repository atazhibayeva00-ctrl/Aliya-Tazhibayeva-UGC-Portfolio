import { useEffect, useRef, useState } from "react";
import type { Clip } from "../content";

// Only one clip plays at a time across the page.
let activeStop: (() => void) | null = null;

type Mode = "idle" | "preview" | "playing";

export default function VideoCard({ clip }: { clip: Clip }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const wrap = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<Mode>("idle");
  const [muted, setMuted] = useState(true);
  const [blocked, setBlocked] = useState(false);
  const modeRef = useRef<Mode>("idle");
  modeRef.current = mode;

  const stop = () => {
    const v = ref.current;
    if (v) { v.pause(); v.currentTime = 0; v.muted = true; }
    setMuted(true);
    setMode("idle");
  };
  // Stable handle so re-renders aren't mistaken for a different card.
  const stopRef = useRef(stop); stopRef.current = stop;
  const stableStop = useRef(() => stopRef.current()).current;

  const start = async (m: Mode) => {
    const v = ref.current;
    if (!v) return;
    if (activeStop && activeStop !== stableStop) activeStop();
    activeStop = stableStop;
    // Start with sound. Browsers only allow sound after the visitor has clicked
    // or tapped on the page, so a hover preview before that falls back to muted.
    v.muted = false;
    try {
      await v.play();
    } catch {
      v.muted = true;
      try {
        await v.play();
      } catch {
        setBlocked(true);
        setMuted(true);
        setMode("idle");
        return;
      }
    }
    setBlocked(false);
    setMuted(v.muted);
    setMode(m);
  };

  // Pause when scrolled out of view
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && modeRef.current !== "idle") stop(); }, { threshold: 0.2 });
    io.observe(el);
    return () => { io.disconnect(); if (activeStop === stableStop) activeStop = null; };
  }, []);

  const onEnter = (e: React.PointerEvent) => { if (e.pointerType === "mouse" && modeRef.current === "idle") start("preview"); };
  const onLeave = (e: React.PointerEvent) => { if (e.pointerType === "mouse" && modeRef.current === "preview") stop(); };
  const onClick = () => {
    if (modeRef.current === "playing") stop();
    else start("playing");
  };

  return (
    <div className="vc" ref={wrap} data-mode={mode}>
      <div className="vc-frame" onPointerEnter={onEnter} onPointerLeave={onLeave}>
        <video ref={ref} className="vc-video" src={clip.src} poster={clip.poster} playsInline loop muted preload="none" />
        <button className="vc-hit" onClick={onClick} aria-label={(mode === "playing" ? "Stop " : "Play ") + clip.title}>
          <span className="vc-play" aria-hidden="true">{mode === "playing" ? "❚❚" : "▶"}</span>
        </button>
        {mode !== "idle" ? (
          <button
            className={"vc-sound" + (muted ? " vc-sound--off" : "")}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            onClick={(e) => {
              e.stopPropagation();
              const v = ref.current; if (!v) return;
              v.muted = !v.muted; setMuted(v.muted);
              if (mode === "preview") setMode("playing");
            }}
          >{muted ? "🔇 Click for sound" : "🔊 Sound on"}</button>
        ) : null}
        {clip.label ? <div className="vc-label"><span>{clip.label}</span></div> : null}
      </div>
      <p className="vc-title">{clip.title}</p>
      {blocked ? <p className="vc-note">Tap again to play</p> : null}
    </div>
  );
}
