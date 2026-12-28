import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import Reveal from '../blocks/Reveal';
import RevealLines from '../blocks/RevealLines';
import WorkOrbit from '../WorkOrbit/WorkOrbit';
import './Hero.css';

const HEADLINE = 'Make your business\nimpossible to underestimate';
const LEDE =
  'Close the perception gap that’s holding your business back, with executive-level creative expertise that’s supercharged by AI.';

const SPRING = { stiffness: 110, damping: 26, mass: 0.6 };   /* as ScrollMotion.jsx */

/**
 * Hero (2026-12-28) — headline, one sentence, the two ways in, then the work
 * circulating beneath it.
 *
 * As the page moves, the words let go first: they lift a little faster than the
 * scroll and fade, handing the screen to the ring opening up behind them.
 */
export default function Hero() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, -56]), SPRING);
  const opacity = useTransform(scrollYProgress, [0.45, 0.95], [1, 0]);

  return (
    <div className="hero">
      <motion.section className="hero__copy container" ref={ref} style={still ? undefined : { y, opacity }}>
        <RevealLines as="h1" className="hero__headline" text={HEADLINE} delay={0.1} />
        <Reveal as="p" className="hero__lede" delay={0.45}>
          {LEDE}
        </Reveal>
        <Reveal className="hero__actions" delay={0.55}>
          <a href="/engagements#brand-team" className="btn-primary">Brand Team</a>
          <a href="/engagements#integrated-partnership" className="btn-primary btn-outline">
            Integrated Partnership
          </a>
        </Reveal>
      </motion.section>

      <WorkOrbit />
    </div>
  );
}
