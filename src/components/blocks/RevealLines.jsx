import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './scroll-text.css';

/**
 * RevealLines — a headline that rises out of its own baseline, line by line.
 *
 * Reveal lifts a whole block 28px. A display headline can afford more than
 * that: here each line travels its full height from behind a clip, one line
 * just after the other (the entrance afternow.co and primary.studio both use
 * on their large type). Same expo curve as everything else that moves.
 *
 * Lines are whatever the browser wrapped, so the words are measured after
 * layout and share their line's delay. `\n` in the text is a line break the
 * design asks for on wide screens; phones ignore it and wrap naturally.
 *
 * Screen readers get the plain sentence from aria-label. Reduced motion
 * renders ordinary text.
 */
const EASE_MOVE = [0.19, 1, 0.22, 1];            /* --ease-out-expo */
const LINE_STAGGER = 0.09;

const word = {
  hidden: { y: '112%' },
  shown: ({ line, delay }) => ({
    y: '0%',
    transition: { duration: 1.1, ease: EASE_MOVE, delay: delay + line * LINE_STAGGER },
  }),
};

export default function RevealLines({ as = 'h2', text, className = '', delay = 0, amount = 0.4, ...rest }) {
  const still = useReducedMotion();
  const ref = useRef(null);
  const [lines, setLines] = useState([]);
  const plain = text.replace(/\n/g, ' ');

  useLayoutEffect(() => {
    if (still || !ref.current) return undefined;
    const measure = () => {
      let line = -1;
      let top = null;
      setLines(
        [...ref.current.querySelectorAll('.reveal-lines__word')].map((el) => {
          if (top === null || Math.abs(el.offsetTop - top) > 4) {
            line += 1;
            top = el.offsetTop;
          }
          return line;
        }),
      );
    };
    measure();
    // The web font can move a word to another line after first paint.
    let live = true;
    document.fonts?.ready.then(() => live && ref.current && measure());
    return () => { live = false; };
  }, [still, text]);

  const Tag = as;
  const rows = text.split('\n').map((r) => r.split(' '));

  if (still) {
    return (
      <Tag className={className} {...rest}>
        {rows.map((r, i) => (
          <Fragment key={i}>
            {i > 0 && <>{' '}<br className="reveal-lines__br" /></>}
            {r.join(' ')}
          </Fragment>
        ))}
      </Tag>
    );
  }

  const Motion = motion[as];
  let n = -1;
  return (
    <Motion
      ref={ref}
      className={`reveal-lines ${className}`.trim()}
      aria-label={plain}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {rows.map((r, i) => (
        <Fragment key={i}>
          {i > 0 && <br className="reveal-lines__br" />}
          {r.map((w) => {
            n += 1;
            return (
              <Fragment key={n}>
                <span className="reveal-lines__word" aria-hidden="true">
                  <motion.span
                    className="reveal-lines__rise"
                    variants={word}
                    custom={{ line: lines[n] ?? 0, delay }}
                  >
                    {w}
                  </motion.span>
                </span>{' '}
              </Fragment>
            );
          })}
        </Fragment>
      ))}
    </Motion>
  );
}
