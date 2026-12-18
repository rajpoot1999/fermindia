import PageHero from '../components/PageHero.jsx';
import Calculator from '../components/Calculator.jsx';
import Faq from '../components/Faq.jsx';

export default function CalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Budget Calculator"
        title="How much will your home interior cost?"
        sub="Answer a few questions. Get an indicative estimate in under a minute, with a room-wise breakdown you can share with your family."
        crumbs={[{ label: 'Budget Calculator' }]}
      />
      <Calculator />
      <Faq />
    </>
  );
}
