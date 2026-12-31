import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Scroll-linked motion — the quiet tier.
 *
 * Entrance reveals (Reveal.jsx) fire once. These respond to the scroll itself,
 * continuously, and are kept small enough to be felt rather than noticed:
 *
 *   ScrollSettle   a media frame grows from 0.96 to 1 as it enters, so images
 *                  and carousels seem to arrive and settle instead of sitting
 *                  flat on the page.
 *   Parallax       the picture inside a frame drifts a few percent against the
 *                  scroll. The frame clips it, and the picture is over-scaled
 *                  just enough that its edges never show.
 *   Drift          a row that runs off the side of the screen slides in from the
 *                  right as its section comes up: the work samples, testimonials.
 *
 * One entrance lives here too, because it came from the work samples:
 *
 *   TipUp          a card starts leaning back, hinged on its bottom edge, and
 *                  stands up, each a beat after the last. Phones get a plain rise.
 *
 * The scroll-linked ones are damped with a spring, so a flick of the wheel eases in rather than
 * tracking the scrollbar one-to-one. With reduced motion they render the plain
 * element. Hooks are called before that early return on purpose.
 */

const PHONE = '(max-width: 760px)';
const onPhone = () => typeof window !== 'undefined' && window.matchMedia(PHONE).matches;
const SPRING = { stiffness: 110, damping: 26, mass: 0.6 };

export function ScrollSettle({ as = 'div', from = 0.96, style, children, ...rest }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.35'] });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [from, 1]), SPRING);

  const Tag = as;
  if (still) {
    return (
      <Tag ref={ref} style={style} {...rest}>
        {children}
      </Tag>
    );
  }
  const Motion = motion[as];
  return (
    <Motion ref={ref} style={{ ...style, scale }} {...rest}>
      {children}
    </Motion>
  );
}

/** Wrap an <img> or <video> that fills its frame. `distance` is percent each way. */
export function Parallax({ distance = 5, className = '', children }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useSpring(
    useTransform(scrollYProgress, [0, 1], [`${-distance}%`, `${distance}%`]),
    SPRING,
  );

  if (still) {
    return (
      <div ref={ref} className={`parallax ${className}`}>
        {children}
      </div>
    );
  }
  return (
    <div ref={ref} className={`parallax ${className}`}>
      <motion.div className="parallax__inner" style={{ y, scale: 1 + (distance * 2) / 100 }}>
        {children}
      </motion.div>
    </div>
  );
}

/** A sideways row. Wraps the drag track, so the two never fight over one transform. */
export function Drift({ distance = 140, className, children }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 0.72'] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [onPhone() ? distance / 3 : distance, 0]), {
    stiffness: 90, damping: 26, mass: 0.6,
  });

  if (still) return <div ref={ref} className={className}>{children}</div>;
  // The still outer box is what is measured; the moving one would chase itself.
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ x }}>{children}</motion.div>
    </div>
  );
}

/** One card of a row. `index` is its place in the row, for the stagger. */
export function TipUp({ as = 'div', index = 0, style, children, ...rest }) {
  const still = useReducedMotion();
  if (still) {
    const Tag = as;
    return <Tag style={style} {...rest}>{children}</Tag>;
  }
  const flat = onPhone();
  const delay = flat ? 0 : Math.min(index, 4) * 0.07;
  const Motion = motion[as];
  return (
    <Motion
      initial={{ opacity: 0, rotateX: flat ? 0 : 34, y: flat ? 28 : 60 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 1.1, ease: [0.19, 1, 0.22, 1], delay,     /* --ease-out-expo */
        opacity: { duration: 0.4, ease: 'linear', delay },
      }}
      style={{ ...style, transformPerspective: 1500, transformOrigin: 'center bottom' }}
      {...rest}
    >
      {children}
    </Motion>
  );
}
