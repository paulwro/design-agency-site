import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import Reveal, { RevealGroup, RevealItem } from '../blocks/Reveal';
import RevealLines from '../blocks/RevealLines';
import Staircase from './Staircase';
import { brandTeamIntro, outcomes } from './outcomes-data';
import './StagesSection.css';

/* The FAQ's panel timing: height is the movement, the copy fades faster. */
const PANEL = {
  height: { duration: 0.5, ease: [0.19, 1, 0.22, 1] },
  opacity: { duration: 0.3, ease: [0.445, 0.05, 0.55, 0.95] },
};

function Outcome({ item, open, onToggle }) {
  return (
    <>
      <h4 className="outcome__heading">
        <button
          type="button"
          className="outcome__toggle"
          id={`outcome-${item.id}`}
          aria-expanded={open}
          aria-controls={`outcome-${item.id}-panel`}
          onClick={onToggle}
        >
          <span>{item.title}</span>
          <span className={`outcome__chevron${open ? ' is-open' : ''}`} aria-hidden="true" />
        </button>
      </h4>
      <div id={`outcome-${item.id}-panel`} role="region" aria-labelledby={`outcome-${item.id}`}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              className="outcome__clip"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={PANEL}
            >
              <div className="outcome__panel">
                <p className="outcome__service">{item.service}</p>
                <p className="outcome__body">{item.body}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

/**
 * StagesSection (2026-12-28) — "Critical thinking at every stage" beside the
 * Brand Team outcomes.
 *
 * The staircase and its headline are one object, set level with the middle of
 * the Brand Team copy and scrolling with it as a single composition (Paul: "lock
 * into the brand team text and just scroll"). The middle is taken from the copy
 * at its shortest, so opening an outcome never nudges the visual.
 */
export default function StagesSection() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const contentRef = useRef(null);
  const still = useReducedMotion();
  const [openId, setOpenId] = useState(null);
  const { scrollYProgress } = useScroll({ target: visualRef, offset: ['start 1', 'start 0.58'] });

  useLayoutEffect(() => {
    const visual = visualRef.current;
    const content = contentRef.current;
    let width = 0;
    let closed = Infinity;
    const measure = () => {
      if (content.offsetWidth !== width) {             // new layout, new measure
        width = content.offsetWidth;
        closed = Infinity;
      }
      closed = Math.min(closed, content.offsetHeight);
      sectionRef.current?.style.setProperty(
        '--visual-top',
        `${Math.max(0, Math.round((closed - visual.offsetHeight) / 2))}px`,
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(visual);
    ro.observe(content);
    return () => ro.disconnect();
  }, []);

  return (
    <section className="stages container" ref={sectionRef}>
      <div className="stages__visual" ref={visualRef}>
        <Staircase progress={scrollYProgress} still={still} />
        <RevealLines className="stages__headline" text={'Critical thinking\nat every stage'} />
      </div>

      <div className="stages__content" ref={contentRef}>
        <Reveal className="stages__intro">
          <h3 className="stages__title">Brand Team</h3>
          <p className="stages__lede">{brandTeamIntro}</p>
        </Reveal>

        <RevealGroup as="ul" className="stages__list" pace="quick" amount={0.1}>
          {outcomes.map((item) => (
            <RevealItem as="li" className="outcome" key={item.id}>
              <Outcome
                item={item}
                open={openId === item.id}
                onToggle={() => setOpenId((id) => (id === item.id ? null : item.id))}
              />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal>
          <a href="/engagements#brand-team" className="btn-primary btn-primary--deep">
            See what’s included
          </a>
        </Reveal>
      </div>
    </section>
  );
}
