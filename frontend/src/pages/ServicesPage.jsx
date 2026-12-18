import PageHero from '../components/PageHero.jsx';
import Services from '../components/Services.jsx';
import Process from '../components/Process.jsx';
import Faq from '../components/Faq.jsx';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Interior Services"
        title="Full-service interior design, designed around how you live."
        sub="14 dedicated service categories — from a single room to complete turn-key homes. Every project is handled by our in-house designers, factory and site teams."
        crumbs={[{ label: 'Services' }]}
      />
      <Services />
      <Process />
      <Faq />
    </>
  );
}
