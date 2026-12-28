import { useState } from 'react';
import { motion } from 'framer-motion';
import Reveal, { RevealGroup, RevealItem } from '../blocks/Reveal';
import RevealLines from '../blocks/RevealLines';
import useGlidePanel, { isHover } from '../blocks/useGlidePanel';
import { engagements } from './engagements-data';
import './EngagementsSection.css';

const HEADLINE = 'Two ways to put\nexperience to work';

const BODY =
  'We are an independent creative studio helping ambitious companies, from startups to enterprise, clarify who they are, sharpen how they show up, and turn that clarity into brand, web, marketing, and AI-enabled creative that drives growth.';

/**
 * The two offers have no box at rest. On hover one panel in the text colour
 * (white in dark mode, ink in light) glides to the row, and the copy inverts
 * exactly where the panel covers it: it is blended against what is behind it
 * rather than cross-faded, so it can never pass through a grey nobody can read.
 */
export default function EngagementsSection() {
  const [hot, setHot] = useState(null);
  const { rowRefs, panel } = useGlidePanel(hot, engagements);

  return (
    <section className="engagements">
      <div className="engagements-header">
        <div className="engagements-heading">
          <div className="engagements-heading__stack">
            <Reveal as="p" className="engagements-kicker">An agency of one</Reveal>
            <RevealLines className="engagements-headline" text={HEADLINE} />
          </div>
          <Reveal as="p" className="engagements-body">{BODY}</Reveal>
        </div>
      </div>

      <RevealGroup
        as="ul"
        className="engagements-list"
        pace="quick"
        onPointerLeave={() => setHot(null)}
      >
        <motion.li className="engagements-panel" role="presentation" aria-hidden="true" style={panel} />
        {engagements.map((item) => (
          <RevealItem
            as="li"
            className="engagements-item"
            key={item.slug}
            ref={(el) => { rowRefs.current[item.slug] = el; }}
            onPointerEnter={(e) => { if (isHover(e)) setHot(item.slug); }}
          >
            <a
              href={`/engagements#${item.slug}`}
              className="engagements-row"
              onFocus={(e) => { if (e.target.matches(':focus-visible')) setHot(item.slug); }}
              onBlur={() => setHot((h) => (h === item.slug ? null : h))}
            >
              <span className="engagements-offer">
                <h3 className="engagements-label">{item.label}</h3>
                <span className="engagements-terms">{item.terms}</span>
              </span>
              <span className="engagements-description">{item.description}</span>
            </a>
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal className="engagements-cta">
        <a href="/engagements" className="btn-primary btn-primary--deep">
          Engagements
        </a>
      </Reveal>
    </section>
  );
}
