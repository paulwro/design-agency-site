import RevealLines from '../blocks/RevealLines';
import ScrubText from '../blocks/ScrubText';
import './AmbitionSection.css';

const HEADLINE = 'Turn ambition into action';
const BODY =
  'We are an independent creative studio helping ambitious companies, from startups to enterprise, clarify who they are, sharpen how they show up, and turn that clarity into brand, web, marketing, and AI-enabled creative that drives growth.';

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
