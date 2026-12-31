import { useEffect, useRef, useState } from 'react';
import {
  animate, motion, useMotionValue, useReducedMotion, useSpring,
} from 'framer-motion';
import { Drift, TipUp } from '../blocks/ScrollMotion';
import RevealLines from '../blocks/RevealLines';
import { workSamples } from './work-teaser-data';
import './WorkTeaser.css';

const HEADLINE = 'Critical thinking at every stage';
const EASE_MOVE = [0.19, 1, 0.22, 1];            /* --ease-out-expo */

/**
 * One tall card. The tilt is COLLINS' own: the card leans back 10 degrees from
 * its bottom edge on a deep perspective and settles flat when pressed. To that
 * we add a few degrees of turn toward the pointer, so it feels held rather than
 * switched. Mouse and keyboard focus only; touch screens get the plain card.
 */
function WorkCard({ sample, index }) {
  const still = useReducedMotion();
  const turn = useSpring(0, { stiffness: 120, damping: 20, mass: 0.6 });

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || still) return;
    const b = e.currentTarget.getBoundingClientRect();
    turn.set(((e.clientX - b.left) / b.width - 0.5) * 8);
  };

  return (
    <TipUp className="work-carousel-card" index={index}>
      <a
        className="tilt-card"
        href={`/work/${sample.id}`}
        aria-label={`${sample.client}, view the work`}
        draggable={false}
        onPointerMove={onPointerMove}
        onPointerLeave={() => turn.set(0)}
      >
        <motion.span className="tilt-card__turn" style={{ rotateY: turn }}>
          <span className="tilt-card__lean">
            <img src={sample.src} alt="" draggable={false} style={{ objectPosition: sample.crop }} />
          </span>
        </motion.span>
      </a>
    </TipUp>
  );
}

function DragCarousel() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const dragged = useRef(false);
  const x = useMotionValue(0);
  const still = useReducedMotion();
  const [maxDrag, setMaxDrag] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return undefined;

    const measure = () => {
      const pad = parseFloat(getComputedStyle(container).paddingLeft) || 0;
      const room = container.clientWidth - pad * 2;
      setMaxDrag(Math.max(0, track.scrollWidth - room));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (x.get() < -maxDrag) x.set(-maxDrag);
  }, [maxDrag, x]);

  // A sideways trackpad swipe moves the row too; vertical scrolling passes through.
  useEffect(() => {
    const el = containerRef.current;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      x.set(Math.max(-maxDrag, Math.min(0, x.get() - e.deltaX)));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [maxDrag, x]);

  // Tabbing to a card that is off the side brings it in.
  const onFocus = (e) => {
    if (!e.target.matches(':focus-visible')) return;
    const card = e.target.closest('.work-carousel-card');
    containerRef.current.scrollLeft = 0;
    animate(x, Math.max(-maxDrag, -card.offsetLeft), still ? { duration: 0 } : { duration: 0.8, ease: EASE_MOVE });
  };

  return (
    <div className="work-carousel-desktop" ref={containerRef} onFocus={onFocus}>
      <Drift>
        <motion.div
          className="work-carousel-track"
          ref={trackRef}
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.08}
          onPointerDownCapture={() => { dragged.current = false; }}
          onDragStart={() => { dragged.current = true; }}
          // Letting go of a drag over a card is not a click on it.
          onClickCapture={(e) => {
            if (!dragged.current) return;
            e.preventDefault();
            e.stopPropagation();
            dragged.current = false;
          }}
        >
          {workSamples.map((sample, i) => <WorkCard sample={sample} index={i} key={sample.id} />)}
        </motion.div>
      </Drift>
    </div>
  );
}

function MobilePeekCarousel() {
  return (
    <div className="work-carousel-mobile">
      {workSamples.map((sample) => (
        <a
          className="work-carousel-card"
          key={sample.id}
          href={`/work/${sample.id}`}
          aria-label={`${sample.client}, view the work`}
        >
          <img src={sample.src} alt="" loading="lazy" style={{ objectPosition: sample.crop }} />
        </a>
      ))}
    </div>
  );
}

export default function WorkTeaser() {
  return (
    <section className="work-teaser">
      <div className="work-teaser-header container">
        <RevealLines className="work-teaser-headline" text={HEADLINE} />
      </div>

      <DragCarousel />
      <MobilePeekCarousel />
    </section>
  );
}
