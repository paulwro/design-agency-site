import TitleBody from '../blocks/TitleBody';
import RuledList from '../blocks/RuledList';
import PillLink from '../blocks/PillLink';
import PriceCta from './PriceCta';
import { Parallax, ScrollSettle } from '../blocks/ScrollMotion';
import './ServiceCard.css';

/**
 * ServiceCard — Figma "Article (Service Card)" 1651:1464
 *
 * Full-width engagement card: a 3-column grid where the copy spans two columns
 * and the third carries a media slot plus client pill links. The price row
 * (see PriceCta) is the only link to the contact form; the client pills have
 * their own destinations.
 *
 * Since 2026-12-28 a card can also carry an `id` (the section links land on it),
 * list items as { title, body } pairs, and a row of `steps` under the copy.
 */
export default function ServiceCard({
  id, title, price, cta, lede, items = [], stepsTitle, steps = [], media, clients = [], href = '/contact',
}) {
  const rows = items.map((it) =>
    typeof it === 'string' ? it : <TitleBody title={it.title} body={it.body} emphasis="strong" />,
  );
  return (
    <ScrollSettle as="article" from={0.985} className="service-card" id={id}>
      <div className="service-card__body">
        <h3 className="service-card__title">{title}</h3>
        {lede && <p className="service-card__lede">{lede}</p>}
        <RuledList items={rows} leadingRule trailingRule />
        {price && <PriceCta label={price} hoverLabel={cta} href={href} />}
      </div>

      <div className="service-card__aside">
        <figure className="service-card__media">
          {media?.src ? (
            <Parallax>
              <img className="service-card__img" src={media.src} alt={media.alt || ''} loading="lazy" />
            </Parallax>
          ) : null}
        </figure>
        {clients.length > 0 && (
          <div className="service-card__clients">
            {clients.map((c) => (
              <PillLink key={c.label} label={c.label} href={c.href} />
            ))}
          </div>
        )}
      </div>

      {steps.length > 0 && (
        <div className="service-card__steps">
          {stepsTitle && <h4 className="service-card__steps-title">{stepsTitle}</h4>}
          <ol className="service-card__steps-list">
            {steps.map((step) => (
              <li key={step.title}>
                <TitleBody title={step.title} body={step.body} emphasis="strong" />
              </li>
            ))}
          </ol>
        </div>
      )}
    </ScrollSettle>
  );
}
