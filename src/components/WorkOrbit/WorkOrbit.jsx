import { useEffect, useRef } from 'react';
import { useAnimationFrame, useReducedMotion } from 'framer-motion';
import { orbitWork } from './orbit-data';
import './WorkOrbit.css';

/**
 * WorkOrbit — the work circulating around one line of type.
 *
 * Six large samples travel clockwise on a wide ring, always upright. The words at the
 * centre never move (Paul, 2026-12-28; the drifting CEO / CMO / CRO / CTO labels
 * and the pause button are gone).
 *
 * MOTION, one loop:
 *   orbit    one turn in 100s. Scrolling adds speed, never direction, so the
 *            ring leans into the scroll and is always moving forward.
 *   opening  the ring blooms from the centre once, then keeps widening the last
 *            few percent as it scrolls to the middle of the screen. Its full
 *            size is what the layout reserves, so it can never reach the hero
 *            above or the headline below.
 *   rest     the ring slows to a stop under the pointer and while a sample has
 *            keyboard focus, so nothing has to be chased to be clicked.
 *
 * The script writes unitless custom properties (--cx, --cy, --cs) and the CSS
 * turns them into distances, so sizes stay in the stylesheet and a resize needs
 * no measuring. Nothing re-renders per frame. Off screen or in a hidden tab the
 * loop and the videos stop; reduced motion gets the finished arrangement, still.
 */
const TURN = 100_000;                      // ms per revolution
const TAU = Math.PI * 2;
const START = -Math.PI / 2;                // first sample at twelve o'clock
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const outExpo = (t) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));

const angleOf = (i) => START + (i / orbitWork.length) * TAU;
const seat = (i, turn = 0) => ({
  '--cx': Math.cos(angleOf(i) + turn).toFixed(4),
  '--cy': Math.sin(angleOf(i) + turn).toFixed(4),
});

export default function WorkOrbit() {
  const still = useReducedMotion();
  const stageRef = useRef(null);
  const cardRefs = useRef([]);

  // Everything the loop reads. A ref, not state: it changes every frame.
  const s = useRef({
    turn: 0, speed: 1, held: false, seen: false, bloom: 0, open: 0.95, lastY: 0, kick: 0,
  }).current;

  useEffect(() => {
    if (still) return undefined;
    const io = new IntersectionObserver(([e]) => {
      s.seen = e.isIntersecting;
      s.lastY = window.scrollY;            // no jump from the scroll that brought it back
      stageRef.current?.querySelectorAll('video').forEach((v) => {
        if (e.isIntersecting) v.play().catch(() => {});   // refused: the poster stays
        else v.pause();
      });
    }, { rootMargin: '10% 0px' });
    io.observe(stageRef.current);
    return () => io.disconnect();
  }, [s, still]);

  useAnimationFrame((_, delta) => {
    if (still || !s.seen || document.hidden) return;
    const dt = Math.min(delta, 50);        // a dropped frame must not lurch
    const ease = (rate) => 1 - Math.exp(-dt / rate);

    if (s.bloom < 1) s.bloom = Math.min(1, s.bloom + dt / 1900);

    // Scroll: extra speed that dies away, and the ring opening to full size.
    const y = window.scrollY;
    const v = Math.abs(y - s.lastY) / dt;
    s.lastY = y;
    s.kick += (clamp(v, 0, 3) * 5 - s.kick) * ease(260);
    const box = stageRef.current.getBoundingClientRect();
    const mid = (box.top + box.height / 2) / window.innerHeight;   // 0.5 = centred
    s.open += (clamp(1 - Math.max(0, mid - 0.5) * 0.1, 0.95, 1) - s.open) * ease(180);

    const target = s.held ? 0 : 1 + s.kick;
    s.speed += (target - s.speed) * ease(s.held ? 220 : 420);
    s.turn += (dt / TURN) * TAU * s.speed;

    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const b = outExpo(clamp(s.bloom * 1.5 - i * 0.05, 0, 1));
      const r = s.open * b;
      const a = angleOf(i) + s.turn - (1 - b) * 0.9;
      el.style.setProperty('--cx', (Math.cos(a) * r).toFixed(4));
      el.style.setProperty('--cy', (Math.sin(a) * r).toFixed(4));
      el.style.setProperty('--cs', (0.4 + 0.6 * b).toFixed(4));
      el.style.opacity = clamp(b * 1.6, 0, 1).toFixed(3);
    });
  });

  const hold = {
    onPointerEnter: (e) => { if (e.pointerType === 'mouse') s.held = true; },
    onPointerLeave: () => { s.held = false; },
    onFocus: (e) => { if (e.target.matches(':focus-visible')) s.held = true; },
    onBlur: () => { s.held = false; },
  };

  return (
    <section className="orbit" aria-label="Selected work">
      <div
        className={`orbit__stage${still ? ' is-still' : ''}`}
        ref={stageRef}
      >
        <ul className="orbit__ring">
          {orbitWork.map((item, i) => (
            <li
              className="orbit__seat"
              key={item.alt}
              ref={(el) => { cardRefs.current[i] = el; }}
              style={{ ...seat(i), '--w': item.w }}
            >
              <a className="orbit__card" href={`/work/${item.slug}`} draggable={false} {...hold}>
                {item.video && !still ? (
                  <video
                    src={item.video}
                    poster={item.src}
                    aria-label={item.alt}
                    style={{ aspectRatio: item.ratio }}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <img src={item.src} alt={item.alt} style={{ aspectRatio: item.ratio }} draggable={false} />
                )}
              </a>
            </li>
          ))}
        </ul>

        <p className="orbit__core">Empower your core team</p>
      </div>
    </section>
  );
}
