import { RevealGroup, RevealItem } from '../blocks/Reveal';
import RevealLines from '../blocks/RevealLines';
import './PageHero.css';

/**
 * PageHero — Figma 1378:1452 (Studio) / 1388:1468 (Engagements) / 1725:1329 (Work)
 *
 * Shared interior-page hero: headline over lede over the optional button. Same
 * type and entrance as the Home hero (2026-12-28): --type-display, drawn in with
 * --tracking-hero, rising line by line, then the lede and the button.
 */
export default function PageHero({ headline, lede, cta, inset = 'default' }) {
  return (
    <RevealGroup as="section" className={`page-hero container${inset === 'wide' ? ' page-hero--wide' : ''}`}>
      <div className="page-hero__content">
        <div className="page-hero__text">
          <RevealLines as="h1" className="page-hero__headline" text={headline} delay={0.1} />
          {lede && (
            <RevealItem as="p" className="page-hero__lede">
              {lede}
            </RevealItem>
          )}
        </div>
        {cta && (
          <RevealItem>
            <a className="btn-primary" href={cta.href}>
              {cta.label}
            </a>
          </RevealItem>
        )}
      </div>
    </RevealGroup>
  );
}
