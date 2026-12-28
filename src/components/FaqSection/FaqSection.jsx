import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RevealGroup, RevealItem } from '../blocks/Reveal';
import RevealLines from '../blocks/RevealLines';
import useGlidePanel, { isHover } from '../blocks/useGlidePanel';
import { faqs } from './faq-data';
import dropdownIcon from '../../assets/faq/dropdown-icon.svg';
import './FaqSection.css';

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1];
const EASE_IN_OUT_SINE = [0.445, 0.05, 0.55, 0.95];

/* The panel's height is the movement and gets the quick tier; the copy fades
   over a shorter window so it is legible before the panel stops growing. At a
   shared 0.3s the answer appeared to be pushed into view by the panel edge. */
const PANEL_TRANSITION = {
  height: { duration: 0.5, ease: EASE_OUT_EXPO },
  opacity: { duration: 0.3, ease: EASE_IN_OUT_SINE },
};

/**
 * FaqSection — headline over a full-width list, on the page's left edge.
 *
 * It used to be two columns with the questions pushed to the right and indented
 * again inside their rows; since 2026-12-28 headline, questions and rules all
 * start where every other section on the site starts.
 *
 * Hover: one container-coloured panel sits behind the question under the pointer
 * and glides between questions. It is opaque and lies OVER the rules, so a rule
 * disappears because the panel is on top of it and returns when it has passed;
 * nothing has to be faded in step. The copy itself never moves: the old 8px
 * nudge re-wrapped long questions, which changed the row's height mid-glide.
 * Every other question steps back to --color-text-dim. An open question keeps
 * the panel once the pointer leaves. On touch screens there is no hover: the
 * panel only marks the open question, and nothing dims.
 */
/* Home keeps the plain "Frequently asked questions" (it helps search and answer
   engines); the other pages name what their questions are about (Paul,
   2026-10-22). */
export default function FaqSection({ items = faqs, title = 'Frequently asked questions' }) {
  const [openId, setOpenId] = useState(null);
  const [hotId, setHotId] = useState(null); // hovered (mouse) or keyboard-focused
  const activeId = hotId ?? openId;
  const { rowRefs, panel } = useGlidePanel(activeId, items);

  return (
    <section className="faq container">
      <RevealLines className="faq-headline" text={title} />

      <RevealGroup
        as="ul"
        className={`faq-list${hotId ? ' is-hot' : ''}`}
        pace="quick"
        onPointerLeave={() => setHotId(null)}
      >
        <motion.li
          className="faq-panel"
          role="presentation"
          aria-hidden="true"
          style={panel}
        />
        {items.map(({ id, question, answer }) => {
          const isOpen = openId === id;
          return (
            <RevealItem
              as="li"
              className={`faq-item${id === activeId ? ' is-active' : ''}`}
              key={id}
              ref={(el) => { rowRefs.current[id] = el; }}
              onPointerEnter={(e) => { if (isHover(e)) setHotId(id); }}
            >
              <button
                type="button"
                className="faq-question"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : id)}
                onFocus={(e) => { if (e.target.matches(':focus-visible')) setHotId(id); }}
                onBlur={() => setHotId((cur) => (cur === id ? null : cur))}
              >
                <span className="faq-question__text">{question}</span>
                <span
                  className={`faq-question__icon${isOpen ? ' is-open' : ''}`}
                  style={{
                    maskImage: `url("${dropdownIcon}")`,
                    WebkitMaskImage: `url("${dropdownIcon}")`,
                  }}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="faq-answer-wrap"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={PANEL_TRANSITION}
                  >
                    <motion.p
                      className="faq-answer"
                      initial={{ y: -8 }}
                      animate={{ y: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } }}
                    >
                      {answer}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
