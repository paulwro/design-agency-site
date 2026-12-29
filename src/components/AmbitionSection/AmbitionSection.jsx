import RevealLines from '../blocks/RevealLines';
import ScrubText from '../blocks/ScrubText';
import './AmbitionSection.css';

const HEADLINE = 'Turn ambition into action';
const BODY =
  'Bring your people, partners and technology together around your most important priorities. Build the momentum to move them forward.';

/**
 * AmbitionSection (2026-12-28) — the thought that follows the orbit. Its proof,
 * the client result, is the StatQuote card right after it.
 */
export default function AmbitionSection() {
  return (
    <section className="ambition container">
      <RevealLines className="ambition__headline" text={HEADLINE} />
      <ScrubText className="ambition__body" text={BODY} />
    </section>
  );
}
