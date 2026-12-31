import Reveal from '../blocks/Reveal';
import { ScrollSettle } from '../blocks/ScrollMotion';
import { featuredQuotes } from '../Hero/quotes-data';
import '../TestimonialSlider/TestimonialSlider.css';
import '../Hero/Hero.css';
import './StatQuote.css';

/**
 * StatQuote (2026-12-29) — one client, one number, on a full-width colour card.
 *
 * The one still relative of the testimonial slider's cards: logo, quote and
 * author on the left; the number, then what it means beside it, on the right.
 * All of its type is borrowed: the slider's (.tsl-card__*) and the hero headline;
 * the stylesheet here is layout only.
 */
export default function StatQuote({ item = featuredQuotes[0] }) {
  return (
    <section className="stat-quote container" aria-label="Client result">
      <ScrollSettle>
      <Reveal as="figure" className="stat-quote__card" style={{ '--stat-bg': item.bg, '--stat-fg': item.fg }}>
        <span
          className="tsl-card__logo-mark stat-quote__logo"
          role="img"
          aria-label={item.logoAlt}
          style={{
            width: item.logoWidth,
            height: item.logoHeight,
            maskImage: `url("${item.logo}")`,
            WebkitMaskImage: `url("${item.logo}")`,
          }}
        />
        <blockquote className="tsl-card__quote stat-quote__quote">
          <p><span className="quote-mark">&ldquo;</span>{item.quote}&rdquo;</p>
        </blockquote>
        <figcaption className="tsl-card__author stat-quote__author">
          <span className="tsl-card__name">{item.name}</span>
          <span className="tsl-card__role">{item.role}</span>
        </figcaption>
        <p className="stat-quote__stat">
          <span className="hero__headline stat-quote__number">{item.stat}</span>
          <span className="stat-quote__context">{item.statContext}</span>
        </p>
      </Reveal>
      </ScrollSettle>
    </section>
  );
}
