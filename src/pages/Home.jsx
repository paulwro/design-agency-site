import Hero from '../components/Hero/Hero';
import AmbitionSection from '../components/AmbitionSection/AmbitionSection';
import StatQuote from '../components/StatQuote/StatQuote';
import StagesSection from '../components/StagesSection/StagesSection';
import ExpertiseSection from '../components/ExpertiseSection/ExpertiseSection';
import EngagementsSection from '../components/EngagementsSection/EngagementsSection';
import WorkTeaser from '../components/WorkTeaser/WorkTeaser';
import TestimonialSlider from '../components/TestimonialSlider/TestimonialSlider';
import FaqSection from '../components/FaqSection/FaqSection';
import { homeFaqs } from '../components/FaqSection/home-faq-data';

/** Home — order set by Paul's Dec 2026 handoff: hero and orbit, ambition, the
 *  client result (added 2026-12-29), critical thinking (Brand Team), work, two ways to work, how we work, FAQs, testimonials. */
export default function Home() {
  return (
    <>
      <Hero />
      <AmbitionSection />
      <StatQuote />
      <StagesSection />
      <WorkTeaser />
      <EngagementsSection />
      <ExpertiseSection />
      <FaqSection items={homeFaqs} />
      <TestimonialSlider />
    </>
  );
}
