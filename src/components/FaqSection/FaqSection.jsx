import { useState } from 'react';
import { motion } from 'framer-motion';
import { RevealGroup, RevealItem } from '../blocks/Reveal';
import Collapse from '../blocks/Collapse';
import RevealLines from '../blocks/RevealLines';
import useGlidePanel, { isHover } from '../blocks/useGlidePanel';
import { faqs } from './faq-data';
import dropdownIcon from '../../assets/faq/dropdown-icon.svg';
import './FaqSection.css';

/**
 * FaqSection — headline on the left, questions on the right; stacked at 900.
 *
 * Both columns sit on the page grid and nothing is indented inside a row, so the
 * rules start on the column and end on the page's right edge (2026-12-29).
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
              <Collapse className="faq-answer-wrap" open={isOpen}>
                <p className="faq-answer">{answer}</p>
              </Collapse>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
