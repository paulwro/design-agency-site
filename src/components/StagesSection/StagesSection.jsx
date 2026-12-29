import { useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal, { RevealGroup, RevealItem } from '../blocks/Reveal';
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
      <h3 className="outcome__heading">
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
      </h3>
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
 * StagesSection — Brand Team: the offer on the left, everything it changes, as a
 * list to open, on the right (Paul, 2026-12-29). The title starts level with the
 * list's first rule and the button ends level with its last. The list is measured
 * with nothing open, so the button holds still while an outcome opens beside it.
 * One column at 900.
 */
export default function StagesSection() {
  const offerRef = useRef(null);
  const listRef = useRef(null);
  const [openId, setOpenId] = useState(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    let width = 0;
    let closed = Infinity;
    const measure = () => {
      if (list.offsetWidth !== width) {                // new layout, new measure
        width = list.offsetWidth;
        closed = Infinity;
      }
      closed = Math.min(closed, list.getBoundingClientRect().height);
      offerRef.current?.style.setProperty('--list-height', `${closed}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

  return (
    <section className="stages container">
      <div className="stages__offer" ref={offerRef}>
        <Reveal className="stages__intro">
          <h2 className="stages__title">Brand Team</h2>
          <p className="stages__lede">{brandTeamIntro}</p>
        </Reveal>
        <Reveal>
          <a href="/engagements#brand-team" className="btn-primary btn-primary--deep" aria-label="Learn more about Brand Team">
            Learn more
          </a>
        </Reveal>
      </div>

      <RevealGroup as="ul" className="stages__list" pace="quick" amount={0.1} ref={listRef}>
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
    </section>
  );
}
