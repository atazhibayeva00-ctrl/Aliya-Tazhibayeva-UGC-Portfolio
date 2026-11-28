import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type KeyboardEvent, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, type Category } from "../content";

gsap.registerPlugin(ScrollTrigger);

type Direction = -1 | 1;

const SCROLL_PER_STEP = 0.46;

// The "sauce" swoosh: a thick stroke along a big circle whose centre sits above
// the stage, tapering at both ends. Angles in degrees (0 = right, 90 = down).
type Swoosh = { a0: number; a1: number; w: number; rot: number };
const SWOOSH_CENTRE = { cx: 560, cy: -420, r: 640 };
// Each category rests in its own spot, thickness and tilt.
const SWOOSH_REST: Swoosh[] = [
  { a0: 50, a1: 98, w: 128, rot: 0 },
  { a0: 46, a1: 124, w: 108, rot: -7 },
  { a0: 60, a1: 126, w: 142, rot: 6 },
  { a0: 40, a1: 100, w: 118, rot: -3 },
];
const rand = (min: number, max: number) => min + Math.random() * (max - min);

function swooshPath({ a0, a1, w }: Swoosh, steps = 48): string {
  const { cx, cy, r } = SWOOSH_CENTRE;
  const outer: string[] = [];
  const inner: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = ((a0 + (a1 - a0) * t) * Math.PI) / 180;
    const h = (w / 2) * Math.pow(Math.sin(Math.PI * t), 0.45);
    const c = Math.cos(a);
    const sn = Math.sin(a);
    outer.push(`${(cx + c * (r + h)).toFixed(1)} ${(cy + sn * (r + h)).toFixed(1)}`);
    inner.push(`${(cx + c * (r - h)).toFixed(1)} ${(cy + sn * (r - h)).toFixed(1)}`);
  }
  return `M${outer.join("L")}L${inner.reverse().join("L")}Z`;
}
const CATEGORY_ACCENTS: Record<Category["id"], string> = {
  beauty: "#a95466",
  fashion: "#967216",
  lifestyle: "#607b68",
  tech: "#61748d",
};

export default function CategoryCoverflow() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const indexRef = useRef(0);
  const reducedMotionRef = useRef(false);
  const swooshRef = useRef<SVGPathElement | null>(null);
  const swooshState = useRef<Swoosh>({ a0: 0, a1: 0, w: 0, rot: 0 });
  const swooshShown = useRef(-1);
  const swooshTl = useRef<gsap.core.Timeline | null>(null);
  const steps = Math.max(CATEGORIES.length - 1, 1);
  const currentCategory = CATEGORIES[active];

  const commitCategory = useCallback((next: number) => {
    if (next === indexRef.current) return;
    indexRef.current = next;
    setActive(next);
  }, []);

  const goTo = useCallback((target: number) => {
    const next = ((target % CATEGORIES.length) + CATEGORIES.length) % CATEGORIES.length;
    commitCategory(next);

    const trigger = triggerRef.current;
    if (trigger) {
      const progress = next / steps;
      trigger.scroll(trigger.start + (trigger.end - trigger.start) * progress);
    }
  }, [commitCategory, steps]);

  const step = useCallback((direction: Direction) => {
    goTo(indexRef.current + direction);
  }, [goTo]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => { reducedMotionRef.current = preference.matches; };
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  // The section is only as tall as its content and stays centred on screen
  // while it is pinned, so there is no empty space above or below it.
  const pinRef = useRef({ top: 0, height: 0 });

  useLayoutEffect(() => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track || !section) return;

    const measure = () => {
      const height = section.offsetHeight;
      const top = Math.max(0, (window.innerHeight - height) / 2);
      const changed = Math.abs(height - pinRef.current.height) > 1 || Math.abs(top - pinRef.current.top) > 1;
      pinRef.current = { top, height };
      track.style.setProperty("--cf-h", `${height}px`);
      track.style.setProperty("--cf-top", `${top}px`);
      return changed;
    };
    measure();

    const snap = reducedMotionRef.current
      ? null
      : {
          snapTo: 1 / steps,
          duration: { min: 0.24, max: 0.56 },
          delay: 0.06,
          ease: "power2.inOut",
        };
    const trigger = ScrollTrigger.create({
      trigger: track,
      start: () => `top ${pinRef.current.top}px`,
      end: () => `bottom ${pinRef.current.top + pinRef.current.height}px`,
      invalidateOnRefresh: true,
      ...(snap ? { snap } : {}),
      onUpdate: (self) => {
        const next = Math.min(CATEGORIES.length - 1, Math.round(self.progress * steps));
        const previous = indexRef.current;
        if (next !== previous) commitCategory(next);
      },
    });

    const onResize = () => { if (measure()) ScrollTrigger.refresh(); };
    const observer = new ResizeObserver(onResize);
    observer.observe(section);
    window.addEventListener("resize", onResize);

    triggerRef.current = trigger;
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      trigger.kill();
      triggerRef.current = null;
    };
  }, [commitCategory, steps]);

  // The swoosh stretches along its curve on a different path each time, then
  // settles in the next category's spot, shape and colour.
  useLayoutEffect(() => {
    const path = swooshRef.current;
    if (!path) return;
    const rest = SWOOSH_REST[active % SWOOSH_REST.length];
    const tint = CATEGORY_ACCENTS[CATEGORIES[active].id];
    const cur = swooshState.current;
    const draw = () => {
      path.setAttribute("d", swooshPath(cur));
      path.setAttribute("transform", `rotate(${cur.rot.toFixed(2)} 480 260)`);
    };
    swooshTl.current?.kill();

    if (swooshShown.current === -1) {
      Object.assign(cur, rest);
      draw();
      gsap.set(path, { fill: tint });
      if (!reducedMotionRef.current) {
        // First appearance: start as a thin sliver somewhere random and grow in
        // when the section scrolls into view.
        const startAt = rand(rest.a0 - 10, rest.a1 - 4);
        Object.assign(cur, { a0: startAt, a1: startAt + 4, w: rand(20, 50), rot: rest.rot + rand(-12, 12) });
        draw();
        const tl = gsap.timeline({ paused: true })
          .to(cur, { ...rest, duration: 1.4, ease: "power3.out", onUpdate: draw });
        swooshTl.current = tl;
        ScrollTrigger.create({ trigger: path, start: "top 85%", once: true, onEnter: () => tl.play() });
      }
    } else if (reducedMotionRef.current) {
      Object.assign(cur, rest);
      draw();
      gsap.set(path, { fill: tint });
    } else {
      const sweep: Swoosh = {
        a0: Math.min(cur.a0, rest.a0) - rand(2, 18),
        a1: Math.max(cur.a1, rest.a1) + rand(6, 32),
        w: rand(84, 156),
        rot: (cur.rot + rest.rot) / 2 + rand(-8, 8),
      };
      const out = rand(0.45, 0.7);
      swooshTl.current = gsap.timeline()
        .to(cur, { ...sweep, duration: out, ease: "power2.inOut", onUpdate: draw }, 0)
        .to(cur, { ...rest, duration: rand(0.75, 1), ease: "power3.out", onUpdate: draw }, out)
        .to(path, { fill: tint, duration: 1.1, ease: "power1.inOut" }, 0.1);
    }
    swooshShown.current = active;
  }, [active]);

  useEffect(() => () => { swooshTl.current?.kill(); }, []);

  const handleCardTilt = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotionRef.current) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${(-y * 20).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(x * 20).toFixed(2)}deg`);
  };

  const resetCardTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    // No pointer capture: it would swallow clicks on the cards and the Explore button.
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      step(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div
      className="cf-scroll-track"
      ref={trackRef}
      style={{ height: `calc(var(--cf-h, 100svh) + 100svh * ${steps * SCROLL_PER_STEP})` }}
    >
      <section
        className="category-showcase"
        ref={sectionRef}
        aria-label="Portfolio categories"
        aria-roledescription="carousel"
        tabIndex={0}
        data-testid="region-category-coverflow"
        style={{ "--cf-accent": CATEGORY_ACCENTS[currentCategory.id] } as CSSProperties}
        onKeyDown={handleKeyDown}
      >
        <div className="cf-ambient" aria-hidden="true">
          <span className="cf-ambient-wash" />
          <span className="cf-ambient-noise" />
          <span className="cf-ambient-glow cf-ambient-glow--top" />
          <span className="cf-ambient-glow cf-ambient-glow--top-pulse" />
          <span className="cf-ambient-glow cf-ambient-glow--bottom" />
          <span className="cf-ambient-spot cf-ambient-spot--left" />
          <span className="cf-ambient-spot cf-ambient-spot--right" />
        </div>

        <header className="cf-heading">
          <h2 className="cf-title">A life, in four frames.</h2>
          <p className="cf-location">UGC · everyday, considered</p>
        </header>

        <div
          className="cf-stage"
          role="region"
          aria-label="Portfolio category cards"
          aria-roledescription="carousel"
          tabIndex={0}
          data-testid="region-category-coverflow"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { swipeStart.current = null; }}
        >
          <svg className="cf-swoosh" viewBox="0 0 960 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path ref={swooshRef} className="cf-swoosh-fill" />
          </svg>

          <aside
            className="cf-copy-card"
            key={currentCategory.id}
            aria-live="polite"
            onMouseMove={handleCardTilt}
            onMouseLeave={resetCardTilt}
          >
            <span className="cf-copy-glow" aria-hidden="true" />
            <span className="cf-copy-beams" aria-hidden="true">
              <span className="cf-beam cf-beam--top" />
              <span className="cf-beam cf-beam--right" />
              <span className="cf-beam cf-beam--bottom" />
              <span className="cf-beam cf-beam--left" />
              <span className="cf-corner cf-corner--tl" />
              <span className="cf-corner cf-corner--tr" />
              <span className="cf-corner cf-corner--br" />
              <span className="cf-corner cf-corner--bl" />
            </span>
            <span className="cf-copy-glass">
              <span className="cf-copy-pattern" aria-hidden="true" />
              <span className="cf-copy-mark" aria-hidden="true">{currentCategory.name.charAt(0)}</span>
              <h3 className="cf-copy-title">{currentCategory.name}</h3>
              <p className="cf-copy-description">{currentCategory.blurb}</p>
              <a className="cf-copy-button" href={`#work-${currentCategory.id}`} aria-label={`Explore ${currentCategory.name} work`}>
                Explore the work <span aria-hidden="true">→</span>
              </a>
            </span>
          </aside>

          {CATEGORIES.map((category, index) => {
            let offset = index - active;
            if (offset > CATEGORIES.length / 2) offset -= CATEGORIES.length;
            if (offset < -CATEGORIES.length / 2) offset += CATEGORIES.length;
            const distance = Math.abs(offset);
            const hidden = distance > 1;
            const scale = index === active ? 1 : 0.84;

            return (
              <button
                className="cf-card"
                key={category.id}
                type="button"
                data-category={category.id}
                data-testid={`button-category-${category.id}`}
                aria-label={`Select ${category.name} category`}
                aria-current={index === active ? "true" : undefined}
                aria-hidden={hidden}
                tabIndex={hidden ? -1 : 0}
                onClick={() => goTo(index)}
                style={{
                  "--card-accent": CATEGORY_ACCENTS[category.id],
                  transform: `translate(-50%, -50%) translateX(calc(${offset} * var(--cf-pitch))) translateY(${distance * 12}px) translateZ(${-distance * 90}px) rotateY(${-offset * 12}deg) rotateZ(${offset * 5}deg) scale(${scale})`,
                  opacity: hidden ? 0 : index === active ? 1 : 0.76,
                  zIndex: 10 - distance,
                  pointerEvents: hidden ? "none" : "auto",
                  filter: index === active ? "none" : "saturate(.78) brightness(.84)",
                } as CSSProperties}
              >
                <span className="cf-card-image">
                  <img src={category.photo} alt={category.photoAlt} draggable={false} />
                </span>
                <span className="cf-card-label">{category.name}</span>
              </button>
            );
          })}
        </div>

        <footer className="cf-bottom">
          <div className="cf-selection" aria-live="polite">
            <p className="cf-caption">{currentCategory.blurb}</p>
            <a className="cf-explore" href={`#work-${currentCategory.id}`} aria-label={`Explore ${currentCategory.name} work`}>
              Explore the work <span aria-hidden="true">↗</span>
            </a>
          </div>

          <nav className="cf-pagination" role="tablist" aria-label="Choose a category">
            {CATEGORIES.map((category, index) => (
              <button
                className="cf-page-dot"
                key={category.id}
                type="button"
                role="tab"
                aria-label={`Show ${category.name}`}
                aria-selected={index === active}
                aria-current={index === active ? "true" : undefined}
                onClick={() => goTo(index)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </nav>

          <div className="cf-controls">
            <button
              className="cf-arrow"
              type="button"
              aria-label="Previous category"
              data-testid="button-category-previous"
              onClick={() => step(-1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              className="cf-arrow"
              type="button"
              aria-label="Next category"
              data-testid="button-category-next"
              onClick={() => step(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}
