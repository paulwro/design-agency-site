import Reveal from '../blocks/Reveal';
import RevealLines from '../blocks/RevealLines';
import ScrubText from '../blocks/ScrubText';
import { featuredQuotes } from '../Hero/quotes-data';
import './AmbitionSection.css';

const HEADLINE = 'Turn ambition into action';
const BODY =
  'Bring your people, partners and technology together around your most important priorities. Build the momentum to move them forward.';

/**
 * AmbitionSection (2026-12-28) — the thought that follows the orbit, with the
 * hero's client result set beneath it as the proof.
 */
export default function AmbitionSection() {
  const [quote] = featuredQuotes;
  return (
    <section className="ambition container">
      <div className="ambition__statement">
        <RevealLines className="ambition__headline" text={HEADLINE} />
        <ScrubText className="ambition__body" text={BODY} />
      </div>

      <Reveal as="figure" className="ambition__proof">
        <p className="ambition__badge">{quote.stat}</p>
        <blockquote className="ambition__quote">&ldquo;{quote.quote}&rdquo;</blockquote>
        <figcaption className="ambition__by">
          {quote.name}
          <br />
          {quote.role}
        </figcaption>
      </Reveal>
    </section>
  );
}
