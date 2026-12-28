import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import seat from '../../assets/work/collage-seat.webp';
import coin from '../../assets/work/collage-coin.webp';
import hoodie from '../../assets/work/orbit-inbox-hoodie.webp';
import neon from '../../assets/work/orbit-wigginx-neon.webp';
import booklet from '../../assets/work/orbit-cpx-booklet.webp';
import './blocks.css';

/**
 * FloatingCollage — Figma "Floating Imgs" 1630:1384 / 1787:1457
 *
 * Media slots positioned as percentages of a stage, so the arrangement scales
 * intact instead of relying on fixed pixel offsets. The slots float over one
 * another (Paul, 2026-12-28; they used to be kept 60px apart): each overlaps its
 * neighbours by about a fifth, and list order is depth, last on top.
 *
 * MOTION. Pure parallax. Every slot is on screen from the start — nothing fades
 * in, so you never see several images dissolving over each other — and each one
 * travels against the scroll at its own `depth` (px of travel each way across
 * the section's pass through the viewport). The depths differ a lot, so the
 * slots slide over one another at different speeds and you see more or less of
 * each as you scroll: small, "closer" slots move fastest, big ones barely move.
 * Neighbours' depths stay within ~80 of each other, so the overlaps shift but
 * never come fully apart.
 *
 * Below 900px the cluster is re-laid out for a phone (`mobile`: its own stage
 * and a position per slot, same shapes, larger and staggered) and keeps the
 * parallax, with a shorter travel. Reduced motion renders the static arrangement.
 *
 * Slots take { x, y, w, h, depth, round, bg, src, alt, video }. `bg` is a placeholder
 * fill until `src` or `video` ({ src, poster }) exists; a video autoplays muted on
 * a loop. `stage` ({ w, h }) sets the coordinate space the slots are placed in.
 */
const STAGE = { w: 1160, h: 960 };

const DEFAULT_ITEMS = [
  { x: 250, y: 0, w: 640, h: 427, depth: 24, src: seat, alt: 'Chief Seconds title slide in a boardroom' },
  { x: 40, y: 190, w: 330, h: 412, depth: 56, src: hoodie, alt: 'Inbox Health branded hoodie' },
  { x: 790, y: 250, w: 330, h: 247, depth: 84, src: neon, alt: 'Wiggin(x) neon sign' },
  { x: 540, y: 380, w: 400, h: 400, depth: 50, round: true, src: coin, alt: 'Chief Seconds challenge coin' },
  { x: 250, y: 560, w: 380, h: 285, depth: 100, src: booklet, alt: 'CPX brochure covers' },
];

/* Phone arrangement for the default (Engagements) cluster, in a 342-wide stage:
   the same five, in the same stacking order. */
const DEFAULT_MOBILE = {
  stage: { w: 342, h: 520 },
  items: [
    { x: 42, y: 0, w: 300, h: 200, depth: 10 },
    { x: 0, y: 130, w: 150, h: 187, depth: 22 },
    { x: 172, y: 170, w: 170, h: 127, depth: 32 },
    { x: 118, y: 264, w: 176, h: 176, depth: 20, round: true },
    { x: 14, y: 372, w: 176, h: 132, depth: 38 },
  ],
};

const pct = (n, total) => `${(n / total) * 100}%`;

function useWide() {
  const [wide, setWide] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 901px)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)');
    const on = () => setWide(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return wide;
}

function Slot({ item, progress, animate, stage }) {
  const y = useTransform(progress, [0, 1], [item.depth ?? 0, -(item.depth ?? 0)]);
  const place = {
    left: pct(item.x, stage.w),
    top: pct(item.y, stage.h),
    width: pct(item.w, stage.w),
    height: pct(item.h, stage.h),
  };

  const figure = (
    <figure
      className={`floating-collage__item${item.round ? ' floating-collage__item--round' : ''}`}
      style={item.bg ? { background: item.bg } : undefined}
    >
      {item.video ? (
        <video
          className="floating-collage__img"
          src={item.video.src}
          poster={item.video.poster}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : item.src ? (
        <img className="floating-collage__img" src={item.src} alt={item.alt || ''} loading="lazy" />
      ) : null}
    </figure>
  );

  if (!animate) {
    return (
      <div className="floating-collage__slot" style={place}>
        {figure}
      </div>
    );
  }

  return (
    <motion.div className="floating-collage__slot" style={{ ...place, y }}>
      {figure}
    </motion.div>
  );
}

export default function FloatingCollage({
  items: desktopItems = DEFAULT_ITEMS,
  stage: desktopStage = STAGE,
  mobile = desktopItems === DEFAULT_ITEMS ? DEFAULT_MOBILE : null,
}) {
  const stageRef = useRef(null);
  const reduce = useReducedMotion();
  const wide = useWide();
  const animate = !reduce;

  /* On a phone each slot keeps its shape and fill and takes the mobile
     position; with no mobile layout it falls back to the desktop one. */
  const phone = !wide && mobile;
  const stage = phone ? mobile.stage : desktopStage;
  const items = phone
    ? desktopItems.map((item, i) => ({ ...item, ...mobile.items[i] }))
    : desktopItems;

  /* 0 as the stage's top edge enters at the bottom of the viewport, 1 as its
     bottom edge leaves at the top: the full pass, so the drift is continuous. */
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section className={`floating-collage container${phone ? ' floating-collage--phone' : ''}`}>
      <div
        className="floating-collage__stage"
        ref={stageRef}
        style={{ aspectRatio: `${stage.w} / ${stage.h}` }}
      >
        {items.map((item, i) => (
          <Slot item={item} progress={scrollYProgress} animate={animate} stage={stage} key={i} />
        ))}
      </div>
    </section>
  );
}
