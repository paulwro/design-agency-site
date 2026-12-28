import { Fragment, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import './scroll-text.css';

/**
 * ScrubText — a statement that comes up to full strength as you read down it.
 *
 * Tied to the scroll, not to a timer: the words brighten in order while the
 * paragraph crosses the middle of the screen, and step back if you scroll up.
 * For one or two sentences set large; body copy should simply be there.
 *
 * Every word is legible from the start (it begins at 28%, never at nothing).
 * Reduced motion renders ordinary text.
 */
const FLOOR = 0.28;
const SPRING = { stiffness: 140, damping: 30, mass: 0.4 };

function Word({ progress, from, to, children }) {
  const opacity = useTransform(progress, [from, to], [FLOOR, 1]);
  return (
    <motion.span aria-hidden="true" style={{ opacity }}>
      {children}
    </motion.span>
  );
}

export default function ScrubText({ as = 'p', text, className = '' }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.52'] });
  const progress = useSpring(scrollYProgress, SPRING);

  const Tag = as;
  if (still) return <Tag ref={ref} className={className}>{text}</Tag>;

  const words = text.split(' ');
  // Neighbouring words overlap, so the light moves as a soft edge, not a cursor.
  const step = 1 / (words.length + 4);
  return (
    <Tag ref={ref} className={className}>
      <span className="scrub-text__sr">{text}</span>
      {words.map((w, i) => (
        <Fragment key={i}>
          <Word progress={progress} from={i * step} to={(i + 5) * step}>{w}</Word>{' '}
        </Fragment>
      ))}
    </Tag>
  );
}
