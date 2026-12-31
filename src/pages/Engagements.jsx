import PageHero from '../components/PageHero/PageHero';
import FloatingCollage from '../components/blocks/FloatingCollage';
import RevealLines from '../components/blocks/RevealLines';
import SectionHeader from '../components/blocks/SectionHeader';
import TitleBody from '../components/blocks/TitleBody';
import { TipUp } from '../components/blocks/ScrollMotion';
import DividedRow from '../components/blocks/DividedRow';
import MediaPanel from '../components/blocks/MediaPanel';
import ServiceCard from '../components/ServiceCard/ServiceCard';
import ServiceListCard from '../components/ServiceListCard/ServiceListCard';
import FaqSection from '../components/FaqSection/FaqSection';
import Reveal, { RevealGroup, RevealItem } from '../components/blocks/Reveal';
import { hero, engagementTypes, services, whyClients, engagementFaqs } from './engagements-data';
import './Engagements.css';

/** Engagements — Figma 1161:1166 · see 01_branding/figma-spec-engagements.md */
export default function Engagements() {
  return (
    <>
      <PageHero headline={hero.headline} lede={hero.lede} />

      <FloatingCollage />

      <section className="engagements-page__section container">
        <SectionHeader headline={engagementTypes.headline} as="h2" width="two-thirds" />
        <RevealGroup className="engagements-page__cards">
          {engagementTypes.cards.map((card, i) => (
            <RevealItem key={i}>
              <ServiceCard {...card} />
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="engagements-page__section container">
        <RevealLines className="engagements-page__heading" text={services.heading} />
        <div className="service-grid">
          {services.cards.map((card, i) => (
            <TipUp index={i % 3} key={i}>
              <ServiceListCard {...card} />
            </TipUp>
          ))}
        </div>
      </section>

      <section className="engagements-page__section container">
        <SectionHeader headline={whyClients.heading} as="h2" width="full" level={3} />
        <Reveal>
          <DividedRow columns={3} rule="none" className="engagements-page__why">
            {whyClients.reasons.map((r, i) => (
              <TitleBody key={i} title={r.title} body={r.body} />
            ))}
          </DividedRow>
        </Reveal>
      </section>

      <MediaPanel items={[{}, {}]} ratio="600 / 544" />

      <FaqSection items={engagementFaqs} title="The practical questions" />
    </>
  );
}
